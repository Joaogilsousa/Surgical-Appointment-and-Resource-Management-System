import { Component, OnInit, ElementRef, AfterViewInit, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule, NgClass, NgIf } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import * as THREE from 'three';
import { NgZone } from '@angular/core';
import { GLTF, GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { Audio, AudioListener, AudioLoader } from 'three';
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry';
import {FontLoader} from 'three/examples/jsm/loaders/FontLoader';
import { DatePipe } from '@angular/common';


export interface SlotDTO {
  startTime: Date;
  endTime: Date;
}
export interface Room {
 // Ou número, dependendo do tipo na base de dados
  type: string;
  capacity: number;
  currentStatus: string;
  assignedEquipment: string[];
  eventSlots: SlotDTO[];
  maintenanceSlots: SlotDTO[];
  id: number;
  // Campos adicionais para o frontend
  dimensions: { width: number; height: number };
  position: { x: number; y: number };
}

@Component({
  selector: 'app-3d-floor',
  templateUrl: './3d-floor.component.html',
  standalone: true,
  imports: [NgClass, NgIf, CommonModule],
  styleUrls: ['./3d-floor.component.scss'],
  providers: [DatePipe]
})
export class ThreeDVisualzationComponent implements OnInit, AfterViewInit {
  rooms: Room[] = [];
  mixers: THREE.AnimationMixer[] = [];
  private loader!: GLTFLoader;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private textureLoader!: THREE.TextureLoader;
  private controls!: OrbitControls;
  private primaryLight!: THREE.DirectionalLight;
  selectedRoom: Room | null = null;
  overlayVisible: boolean = false;


  // Propriedades
  mouse: THREE.Vector2 = new THREE.Vector2();
  raycaster: THREE.Raycaster = new THREE.Raycaster();
  selectedObject: THREE.Object3D | null = null;

  constructor(
    private http: HttpClient,
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone, // Adicione NgZone ao construtor
  public datePipe: DatePipe // Adicione o DatePipe ao construtor

) {
  }

  ngOnInit(): void {
    console.log('Modelo de visualização 3D iniciado');
    window.addEventListener('keydown', this.handleKeyDown.bind(this));

  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeThreeJS();  // Inicializa Three.js
      setTimeout(() => {
        this.loadRooms();
        this.loadWalkingDoctor();
        this.loadVendingMachineModel(-8, 15);
      }, 200);  // Dá algum tempo para garantir que o Three.js seja inicializado
    }
  }
  loadRooms(): void {
    console.log('loadRooms called');
    this.http.get<Room[]>('http://localhost:5265/api/rooms').subscribe(
      (data) => {
        console.log('Rooms data loaded:', data);

        // Adicionar campos "dimensions" e "position" para cada sala
        this.rooms = data.map((room, index) => ({
          ...room, // Dados retornados pelo backend
          dimensions: { width: 12, height: 10 }, // Valores padrão
          position: { x: 0, y: 0 } // Posição calculada
        }));

        this.generateHospitalRooms(); // Criar as salas no cliente
      },
      (error) => {
        console.error('Failed to load rooms from API:', error);
      }
    );
  }

  initializeThreeJS(): void {
    console.log('initializeThreeJS called');
    if (isPlatformBrowser(this.platformId)) {
      console.log('Initializing ThreeJS on the client side');

      // Inicialização dos carregadores
      this.textureLoader = new THREE.TextureLoader();
      this.loader = new GLTFLoader();

      // Configuração básica da cena, câmera e renderizador
      const width = window.innerWidth;
      const height = window.innerHeight;


      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0xf0f0f0);

      // Configuração da câmera
      this.camera = new THREE.PerspectiveCamera(90, width / height, 0.1, 1000);
      this.camera.position.set(0, 5, 10);
      this.camera.lookAt(new THREE.Vector3(0, 0, 0));
      this.camera.rotation.x = -Math.PI / 6;
      this.camera.updateProjectionMatrix();

      // Configuração do renderizador
      this.renderer = new THREE.WebGLRenderer({ antialias: true });
      this.renderer.setSize(width, height);
      this.renderer.shadowMap.enabled = true; // Ativar sombras
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Sombra suave
      this.el.nativeElement.appendChild(this.renderer.domElement);

      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true; // Suaviza a rotação/movimento
      this.controls.dampingFactor = 0.1;
      this.controls.enablePan = true; // Habilita o movimento panorâmico
      this.controls.screenSpacePanning = true; // Panning no espaço 2D
      this.controls.enableZoom = true; // Permite zoom

      // Associa o botão esquerdo ao pan
      this.controls.mouseButtons = {
        LEFT: THREE.MOUSE.PAN,      // Botão esquerdo para mover (pan)
        MIDDLE: THREE.MOUSE.DOLLY,  // Zoom com o botão do meio
        RIGHT: THREE.MOUSE.ROTATE   // Botão direito para orbitar
      };

      // Defina limites para o movimento panorâmico se necessário
      this.controls.maxPolarAngle = Math.PI / 2; // Limita a inclinação da câmera
      this.controls.target.set(0, 0, 0); // Define o ponto inicial de foco
      this.controls.update(); // Atualiza os controles

      // Iluminação
      this.initializeLighting();

      const listener = new AudioListener();
      this.camera.add(listener);

      // Carregue o áudio de fundo
      const audioLoader = new AudioLoader();
      const backgroundMusic = new Audio(listener);

      audioLoader.load('/assets/hospitalAmbienceSound.mp3', (buffer) => {
        backgroundMusic.setBuffer(buffer);
        backgroundMusic.setLoop(true); // Música em loop
        backgroundMusic.setVolume(0.5); // Volume ajustável (0.0 a 1.0)
        backgroundMusic.play(); // Inicia a reprodução
      });

      // Adiciona o piso à cena
      const floorWidth = 70;
      const floorDepth = 40;
      const floorPositionX = 40;
      const floorPositionZ = 10;
      const wallHeight = 5.6; // Altura das paredes
      const wallDepth = 0.2; // Espessura das paredes


      const hospitalWallsTexture = this.textureLoader.load('/assets/hospitalWallsss.jpg');
      const floorTexture = this.textureLoader.load('/assets/7618_edelweiss.jpg');
      floorTexture.wrapS = THREE.RepeatWrapping;
      floorTexture.wrapT = THREE.RepeatWrapping;
      floorTexture.repeat.set(10, 10);

      const floorGeometry = new THREE.PlaneGeometry(floorWidth, floorDepth);
      const floorMaterial = new THREE.MeshStandardMaterial({ map: floorTexture });
      const hospitalMaterial = new THREE.MeshStandardMaterial({ map: hospitalWallsTexture });
      const floorMesh = new THREE.Mesh(floorGeometry, floorMaterial);
      floorMesh.receiveShadow = true; // Ativar recepção de sombras no chão
      floorMesh.position.set(floorPositionX, 0, floorPositionZ);
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.rotation.z = Math.PI ;

      this.scene.add(floorMesh);
      // Cria as paredes externas do hospital
      this.createHospitalWallsFromFloor(
        floorWidth,
        floorDepth,
        floorPositionX,
        floorPositionZ,
        wallHeight,
        wallDepth,
        hospitalMaterial
      );

      // **Registro do evento de clique**
      this.renderer.domElement.addEventListener('click', this.onMouseClick.bind(this));
      console.log('Mouse click listener added to renderer DOM element!');


      this.animate();
    } else {
      console.error('initializeThreeJS called on the server side');
    }
  }

  initializeLighting(): void {
    // 1. Luz Ambiente para iluminação geral
    const globalLight = new THREE.AmbientLight(0xffffff, 0.3);
    this.scene.add(globalLight);

    // 2. Luz Principal Direcional (representando luz solar)
    this.primaryLight = new THREE.DirectionalLight(0xffffff, 0.8); // Agora `primaryLight` está declarado
    this.primaryLight.position.set(20, 40, 20);
    this.primaryLight.castShadow = true;
    this.primaryLight.shadow.mapSize.width = 2048;
    this.primaryLight.shadow.mapSize.height = 2048;
    this.primaryLight.shadow.camera.near = 0.5;
    this.primaryLight.shadow.camera.far = 100;
    this.primaryLight.shadow.camera.left = -20;
    this.primaryLight.shadow.camera.right = 20;
    this.primaryLight.shadow.camera.top = 20;
    this.primaryLight.shadow.camera.bottom = -20;
    this.scene.add(this.primaryLight);

    // 3. Luz Auxiliar (preenchimento lateral)
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
    fillLight.position.set(-20, 20, 10);
    fillLight.castShadow = true;
    fillLight.shadow.mapSize.width = 1024;
    fillLight.shadow.mapSize.height = 1024;
    fillLight.shadow.camera.near = 0.5;
    fillLight.shadow.camera.far = 100;
    this.scene.add(fillLight);

    // 4. Luz Posterior (para suavizar sombras na parte traseira)
    const rearLight = new THREE.DirectionalLight(0xffffff, 0.3);
    rearLight.position.set(0, 30, -30);
    rearLight.castShadow = false; // Sombras desativadas para evitar duplicação
    this.scene.add(rearLight);

    // 5. Luz Superior (realce vindo de cima)
    const overheadLight = new THREE.DirectionalLight(0xffffff, 0.2);
    overheadLight.position.set(0, 50, 0);
    overheadLight.castShadow = false;
    this.scene.add(overheadLight);

    // 6. Ajuste das sombras
    this.primaryLight.shadow.bias = -0.0001; // Corrigir artefatos de sombra
    this.primaryLight.shadow.radius = 2;     // Suavizar as bordas das sombras

    // Adicionando o controle do slider para alterar a intensidade da luz principal
    const intensitySlider = document.getElementById('lightIntensity') as HTMLInputElement;

    intensitySlider.addEventListener('input', (event: Event) => {
      const target = event.target as HTMLInputElement;
      const newIntensity = parseFloat(target.value);
      this.primaryLight.intensity = newIntensity; // Alterando a intensidade da luz principal
    });
  }

  generateHospitalRooms(): void {
    console.log('createRoomsInScene executado');

    const spacingBetweenRooms = 30; // Espaçamento entre salas na vertical
    const spacingBetweenColumns = 0; // Espaçamento horizontal entre colunas
    const maxRoomsPerColumn = 2; // Número máximo de salas por coluna
    const openingWidth = 2; // Largura das portas
    const wallHeight = 5.6; // Altura das paredes
    const wallDepth = 0.2; // Espessura das paredes

    // Carrega as texturas
    const textureLoader = new THREE.TextureLoader();
    const baseTexture = textureLoader.load('/assets/tiles_0120_color_2k.jpg');
    const normalMap = textureLoader.load('/assets/tiles_0120_normal_directx_2k.png');
    const displacementMap = textureLoader.load('/assets/tiles_0120_height_2k.png');
    const roughnessMap = textureLoader.load('/assets/tiles_0120_roughness_2k.jpg');
    const aoMap = textureLoader.load('/assets/tiles_0120_ao_2k.jpg');

    // Configuração do material das paredes com texturas avançadas
    const wallMaterial = new THREE.MeshStandardMaterial({
      map: baseTexture,            // Textura base
      normalMap: normalMap,        // Normal map (detalhes tridimensionais simulados)
      displacementMap: displacementMap, // Displacement map (relevo físico)
      displacementScale: 0.001,      // Intensidade do relevo
      roughnessMap: roughnessMap,  // Mapa de rugosidade
      aoMap: aoMap,                // Ambient occlusion map
      roughness: 1,                // Superfície rugosa
      metalness: 0,                // Não metálico
    });


    this.rooms.forEach((room, index) => {
      if (room && room.dimensions?.width && room.dimensions?.height) {
        console.log('Adicionando sala ao cenário:', room);

        const roomWidth = 12; // Largura padrão da sala
        const roomDepth = 10; // Profundidade padrão da sala

        // Calcula a posição horizontal (coluna) e vertical (linha) com base no índice
        const currentColumn = Math.floor(index / maxRoomsPerColumn);
        const currentRow = index % maxRoomsPerColumn;
        const positionX = currentColumn * (roomWidth + spacingBetweenColumns); // Posição na direção X
        const positionZ = currentRow * (roomDepth + spacingBetweenRooms) - 10; // Posição na direção Z

        // Adiciona as paredes
        const isRotated = currentRow === 1;
        this.Walls(
          positionX,
          positionZ,
          roomWidth,
          roomDepth,
          openingWidth,
          wallHeight,
          wallDepth,
          wallMaterial,
          isRotated
        );

        // Adiciona outros elementos (portas, ventilação, relógios, etc.)
        this.loadEntranceModel(13 + positionX, positionZ, roomDepth, wallDepth, isRotated);
        this.loadEntranceDoorModel(40 , 5.6/2 , 10 , wallDepth);
        this.loadCouchModel(40 , 5.6/2 , 10 , wallDepth);
        this.loadCouchModel2(40 , 5.6/2 , 10 , wallDepth);
        this.loadReception(25 , 5.6/2 , 10 , wallDepth);
        this.loadReceptionist(25 , 5.6/2 , 10 , wallDepth);
        this.loadVentPanelModel(13 + positionX, positionZ, roomDepth, 0, isRotated);
        this.loadFilledRoomModels(13 + positionX, positionZ, room.currentStatus, 0, room.id,isRotated);
        this.loadWallClockModel(13 + positionX, positionZ, wallHeight, roomDepth, isRotated);
        this.addRoomNumberToWallRaised(
          room.id.valueOf(),
          positionX - roomWidth / 2 + 4 + 13,
          wallHeight / 2 + 1,
          positionZ + (isRotated ? -roomDepth / 2 - 0.1 : roomDepth / 2),
          isRotated
        );
      }
    });
  }

  createHospitalWallsFromFloor(
    floorWidth: number,
    floorDepth: number,
    floorPositionX: number,
    floorPositionZ: number,
    wallHeight: number,
    wallThickness: number,
    wallMaterial: THREE.MeshStandardMaterial
  ): void {
    const halfWidth = floorWidth / 2;
    const halfDepth = floorDepth / 2;

    // Paredes externas baseadas no piso
    const wallHeightHalf = wallHeight / 2;

    // Parede posterior (traseira)
    const backWallGeometry = new THREE.BoxGeometry(floorWidth, wallHeight, wallThickness);
    const backWall = new THREE.Mesh(backWallGeometry, wallMaterial);
    backWall.position.set(floorPositionX, wallHeightHalf, floorPositionZ - halfDepth);
    this.scene.add(backWall);

    // Parede frontal
    const frontWallGeometry = new THREE.BoxGeometry(floorWidth, wallHeight, wallThickness);
    const frontWall = new THREE.Mesh(frontWallGeometry, wallMaterial);
    frontWall.position.set(floorPositionX, wallHeightHalf, floorPositionZ + halfDepth);
    this.scene.add(frontWall);

    // Parede esquerda
    const leftWallGeometry = new THREE.BoxGeometry(wallThickness, wallHeight, floorDepth);
    const leftWall = new THREE.Mesh(leftWallGeometry, wallMaterial);
    leftWall.position.set(floorPositionX - halfWidth, wallHeightHalf, floorPositionZ);
    this.scene.add(leftWall);

    // Parede direita
    const rightWall1Geometry = new THREE.BoxGeometry(wallThickness, wallHeight, 18.5);
    const rightWall1 = new THREE.Mesh(rightWall1Geometry, wallMaterial);
    rightWall1.position.set(floorPositionX + halfWidth, wallHeightHalf, - 11 + floorPositionZ);
    this.scene.add(rightWall1);

    const rightWall2Geometry = new THREE.BoxGeometry(wallThickness, wallHeight, 18.5);
    const rightWall2 = new THREE.Mesh(rightWall2Geometry, wallMaterial);
    rightWall2.position.set(floorPositionX + halfWidth, wallHeightHalf, 11 + floorPositionZ);
    this.scene.add(rightWall2);

    const rightWall3Geometry = new THREE.BoxGeometry(wallThickness, 0.8 , 3.5);
    const rightWall3 = new THREE.Mesh(rightWall3Geometry, wallMaterial);
    rightWall3.position.set(floorPositionX + halfWidth, wallHeightHalf + 2.4 , floorPositionZ);
    this.scene.add(rightWall3);

  }

  // Modificação da função addWalls (não modifica a rotação das paredes)
  Walls(
    posX: number,
    posZ: number,
    roomWidth: number,
    roomHeight: number,
    doorWidth: number,
    wallHeight: number,
    wallThickness: number,
    wallMaterial: THREE.MeshStandardMaterial,
    isRotated: boolean
  ): void {
    // Parede traseira (posterior)
    const rearWallGeometry = new THREE.BoxGeometry(roomWidth, wallHeight, wallThickness);
    const rearWall = new THREE.Mesh(rearWallGeometry, wallMaterial);
    rearWall.position.set(13 + posX, wallHeight / 2, 7 + posZ - roomHeight / 2);
    rearWall.castShadow = true;
    rearWall.receiveShadow = true;
    this.scene.add(rearWall);

    // Parede lateral esquerda
    const sideWallLeftGeometry = new THREE.BoxGeometry(wallThickness, wallHeight, roomHeight);
    const sideWallLeft = new THREE.Mesh(sideWallLeftGeometry, wallMaterial);
    sideWallLeft.position.set(13 + posX - roomWidth / 2, wallHeight / 2, 7 + posZ);
    sideWallLeft.castShadow = true;
    sideWallLeft.receiveShadow = true;
    this.scene.add(sideWallLeft);

    // Parede lateral direita
    const sideWallRightGeometry = new THREE.BoxGeometry(wallThickness, wallHeight, roomHeight);
    const sideWallRight = new THREE.Mesh(sideWallRightGeometry, wallMaterial);
    sideWallRight.position.set(13 + posX + roomWidth / 2, wallHeight / 2, 7 +  posZ);
    sideWallRight.castShadow = true;
    sideWallRight.receiveShadow = true;
    this.scene.add(sideWallRight);

    // Paredes frontais com abertura para porta
    const partialWallWidth = (roomWidth - doorWidth) / 2;

    const frontWallLeftGeometry = new THREE.BoxGeometry(partialWallWidth + wallThickness, wallHeight, wallThickness);
    const frontWallLeft = new THREE.Mesh(frontWallLeftGeometry, wallMaterial);
    frontWallLeft.position.set(13 + posX - roomWidth / 2 + partialWallWidth / 2, wallHeight / 2, 7 + posZ + roomHeight / 2);
    frontWallLeft.castShadow = true;
    frontWallLeft.receiveShadow = true;
    this.scene.add(frontWallLeft);

    const frontWallRightGeometry = new THREE.BoxGeometry(partialWallWidth + wallThickness, wallHeight, wallThickness);
    const frontWallRight = new THREE.Mesh(frontWallRightGeometry, wallMaterial);
    frontWallRight.position.set(13 + posX + roomWidth / 2 - partialWallWidth / 2, wallHeight / 2, 7 +  posZ + roomHeight / 2);
    frontWallRight.castShadow = true;
    frontWallRight.receiveShadow = true;

    if(isRotated){
      frontWallRight.position.z = - 7 + posZ - roomHeight / 2;
      frontWallLeft.position.z = -7 + posZ - roomHeight / 2;
      rearWall.position.z = - 7 +  posZ + roomHeight / 2;
      sideWallLeft.position.z = - 12 +  posZ + roomHeight / 2;
      sideWallRight.position.z = - 12 +  posZ + roomHeight / 2;
    }

    this.scene.add(frontWallRight);
  }

  loadEntranceDoorModel(xCoord: number, zCoord: number, height: number, thickness: number): void {
    this.loader.load(
      '/assets/hospital2_door.glb',
      (gltf: GLTF) => {
        const entranceMesh = gltf.scene;
        console.log('Door model loaded:', entranceMesh);

        entranceMesh.position.set(
          xCoord + 1,
          0,
          zCoord + height / 2 + thickness / 2 - 0.1
        );
        entranceMesh.scale.set(2, 2, 1.8);
        entranceMesh.rotation.y = 0;
        entranceMesh.position.x = xCoord + 35;
        entranceMesh.position.z = 2.1 + zCoord + height / 2 + thickness / 2 - 0.1
        entranceMesh.castShadow = true;
        entranceMesh.receiveShadow = true;

        entranceMesh.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });
        this.scene.add(entranceMesh);
      },
      undefined,
      (err: unknown) =>
        console.error('Error loading door model:', err)
    );
  }

  loadCouchModel(xCoord: number, zCoord: number, height: number, thickness: number): void {
    this.loader.load(
      '/assets/airport_seats.glb',
      (gltf: GLTF) => {
        const entranceMesh = gltf.scene;
        console.log('Door model loaded:', entranceMesh);

        entranceMesh.position.set(
          xCoord + 1,
          0,
          zCoord + height / 2 + thickness / 2 - 0.1
        );
        entranceMesh.scale.set(0.08, 0.08, 0.08);
        entranceMesh.rotation.y = 6.236;
        entranceMesh.position.x = xCoord + 32.1;
        entranceMesh.position.z = 7 + zCoord + height / 2 + thickness / 2 - 0.1
        entranceMesh.castShadow = true;
        entranceMesh.receiveShadow = true;

        entranceMesh.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });
        this.scene.add(entranceMesh);
      },
      undefined,
      (err: unknown) =>
        console.error('Error loading door model:', err)
    );
  }

  loadCouchModel2(xCoord: number, zCoord: number, height: number, thickness: number): void {
    this.loader.load(
      '/assets/airport_seats.glb',
      (gltf: GLTF) => {
        const entranceMesh = gltf.scene;
        console.log('Door model loaded:', entranceMesh);

        entranceMesh.position.set(
          xCoord + 1,
          0,
          zCoord + height / 2 + thickness / 2 - 0.1
        );
        entranceMesh.scale.set(0.08, 0.08, 0.08);
        entranceMesh.rotation.y = 6.236;
        entranceMesh.position.x = xCoord + 32.1;
        entranceMesh.position.z = -7 + zCoord + height / 2 + thickness / 2 - 0.1
        entranceMesh.castShadow = true;
        entranceMesh.receiveShadow = true;

        entranceMesh.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });
        this.scene.add(entranceMesh);
      },
      undefined,
      (err: unknown) =>
        console.error('Error loading door model:', err)
    );
  }

  loadReception(xCoord: number, zCoord: number, height: number, thickness: number): void {
    this.loader.load(
      '/assets/reception_desk.glb',
      (gltf: GLTF) => {
        const entranceMesh = gltf.scene;
        console.log('Door model loaded:', entranceMesh);

        entranceMesh.position.set(
          xCoord + 1,
          0,
          zCoord + height / 2 + thickness / 2 - 0.1
        );
        entranceMesh.scale.set(200, 200, 200);
        entranceMesh.rotation.y = 6.236;
        entranceMesh.position.x = xCoord + 32.1;
        entranceMesh.position.z = 1 + zCoord + height / 2 + thickness / 2 - 0.1
        entranceMesh.castShadow = true;
        entranceMesh.receiveShadow = true;

        entranceMesh.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });
        this.scene.add(entranceMesh);
      },
      undefined,
      (err: unknown) =>
        console.error('Error loading door model:', err)
    );
  }

  loadReceptionist(xCoord: number, zCoord: number, height: number, thickness: number): void {
    this.loader.load(
      '/assets/doctor-3d-model.glb',
      (gltf: GLTF) => {
        const medicModel = gltf.scene;
        console.log('Doctor model loaded:', medicModel);
        medicModel.position.set(39 + xCoord + 0.9, 0,  zCoord + height / 2 + thickness / 2 - 4);
        medicModel.scale.set(0.014, 0.014, 0.014);
        medicModel.rotation.set(0, Math.PI / 2 , 0);

        medicModel.castShadow = true;
        medicModel.receiveShadow = true;

        medicModel.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });

        this.scene.add(medicModel);
      },
      undefined,
      (err) => {
        console.error('Error loading doctor model:', err);
      }
    );
  }



  loadEntranceModel(xCoord: number, zCoord: number, height: number, thickness: number, isRotated : boolean): void {
    this.loader.load(
      '/assets/hospital_door.glb',
      (gltf: GLTF) => {
        const entranceMesh = gltf.scene;
        console.log('Door model loaded:', entranceMesh);

        entranceMesh.position.set(
          xCoord + 1,
          0,
          zCoord + height / 2 + thickness / 2 - 0.1
        );
        entranceMesh.scale.set(0.0027, 0.00355, 0.002);
        entranceMesh.rotation.y = 0;
        entranceMesh.position.x = xCoord +1;
        entranceMesh.position.z = 7 + zCoord + height / 2 + thickness / 2 - 0.1
        entranceMesh.castShadow = true;
        entranceMesh.receiveShadow = true;

        entranceMesh.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });

        if (isRotated) {
          entranceMesh.rotation.y = Math.PI; // 180 graus
          // Ajustar posição para que a rotação não desloque o modelo
          entranceMesh.position.x = xCoord - 1;
          entranceMesh.position.z = - 7 + zCoord - height / 2 + thickness / 2 - 0.1
        }
        this.scene.add(entranceMesh);
      },
      undefined,
      (err: unknown) =>
        console.error('Error loading door model:', err)
    );
  }
  addRoomNumberToWallRaised(
    roomId: number,
    xCoord: number,
    yCoord: number,
    zCoord: number,
    isRotated: boolean
  ): void {
    const fontLoader = new FontLoader();

    fontLoader.load('/assets/fonts/helvetiker_regular.typeface.json', (font) => {
      const textGeometry = new TextGeometry(roomId.toString(), {
        font: font,
        size: 0.5, // Tamanho do texto
        height: 0.1, // Profundidade maior para destacar
        curveSegments: 12, // Suavidade nas curvas
      });

      // Material do texto com cor preta
      const textMaterial = new THREE.MeshStandardMaterial({
        color: 0x000000, // Preto
        metalness: 0.5,
        roughness: 0.2,
      });

      // Criar a malha do texto
      const textMesh = new THREE.Mesh(textGeometry, textMaterial);

      // Posicionar o texto sobre a parede
      textMesh.position.set(xCoord, yCoord, 7 + zCoord + 0.05); // Levemente afastado da parede

      // Ajustar rotação para alinhar com a parede
      textMesh.rotation.x = 0; // Ajuste conforme a parede

      if (isRotated){
        textMesh.rotation.y = Math.PI;
        textMesh.position.z =( - 7 + zCoord + 0.05);
        // Ajuste conforme a parede
      }

      // Adicionar à cena
      this.scene.add(textMesh);
    });
  }



  loadVentPanelModel(xCoord: number, zCoord: number, ceilingHeight: number, angle: number, isRotated: boolean): void {
    this.loader.load(
      '/assets/glass_window.glb',
      (gltf: GLTF) => {
        const ventilationPanel = gltf.scene;
        console.log('Ventilation panel model successfully loaded:', ventilationPanel);

        const defaultHeight = 5.6;
        const adjustedHeight = defaultHeight - 1.31;

        ventilationPanel.position.set(
          xCoord + 0.1,
          adjustedHeight,
          7 + zCoord + ceilingHeight / 2 + 2.7
        );

        ventilationPanel.scale.set(0.54, 0.68, 0.35);
        ventilationPanel.rotation.y = Math.PI / 2;

        ventilationPanel.castShadow = true;
        ventilationPanel.receiveShadow = true;

        ventilationPanel.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });

        if (isRotated) {
          // Ajustar posição para que a rotação não desloque o modelo
          ventilationPanel.position.z = - 7 + zCoord - ceilingHeight / 2 + 2.7;
        }

        this.scene.add(ventilationPanel);
      },
      undefined,
      (err: unknown) =>
        console.error('Error loading ventilation panel model:', err)
    );
  }


  loadVendingMachineModel(xCoord: number, zCoord: number): void {
    this.loader.load(
      '/assets/vending_machine.glb', // Substitua pelo caminho real do modelo da vending machine
      (gltf: GLTF) => {
        const vendingMachine = gltf.scene;
        console.log('Vending machine model loaded:', vendingMachine);

        // Posicionando no canto do chão
        vendingMachine.position.set(15 + xCoord, 0, zCoord);
        vendingMachine.scale.set(0.014, 0.014, 0.014); // Ajuste o tamanho conforme necessário
        vendingMachine.rotation.y = Math.PI / 2; // Rotação para alinhar com a parede

        // Ativar sombras
        vendingMachine.castShadow = true;
        vendingMachine.receiveShadow = true;

        // Garantir que todas as partes do modelo também tenham sombras habilitadas
        vendingMachine.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = false;
            vendingMachine.name = 'VendingMachine';
          }
        });

        // Adicionar à cena
        this.scene.add(vendingMachine);
      },
      undefined,
      (err: unknown) => console.error('Error loading vending machine model:', err)
    );
  }


  loadWallClockModel(xCoord: number, zCoord: number, wallHeight: number, roomDepth: number, isRotated: boolean): void {
    this.loader.load(
      '/assets/wall_clock.glb', // Modelo do relógio
      (gltf: GLTF) => {
        const wallClock = gltf.scene;
        console.log('Wall clock model loaded:', wallClock);

        // Nova posição: encostado à parede oposta
        wallClock.position.set(
          xCoord,
          wallHeight / 2 + 1, // Mantém uma altura mais baixa
          7 + zCoord - roomDepth / 2 + 0.1 // Ajusta para a parede oposta
        );

        wallClock.scale.set(0.2, 0.2, 0.2); // Reduz o tamanho do relógio
        wallClock.rotation.y = 0; // Ajusta a rotação para alinhar com a parede oposta

        // Ativa sombras
        wallClock.castShadow = true;
        wallClock.receiveShadow = true;

        if (isRotated) {
          // Ajustar posição para que a rotação não desloque o modelo
          wallClock.rotation.y = Math.PI; // 180 graus
          wallClock.position.z = -7 + zCoord + roomDepth / 2 - 0.1;
        }

        // Configura sombras nos subcomponentes do modelo
        wallClock.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });

        this.scene.add(wallClock);
      },
      undefined,
      (err: unknown) => console.error('Error loading wall clock model:', err)
    );
  }
  loadWalkingDoctor(): void {
    this.loader.load(
      '/assets/walkingDoctor.glb',
      (gltf: GLTF) => {
        const secondDoctorModel = gltf.scene;
        console.log('Second Doctor model loaded:', secondDoctorModel);

        // Posicione o modelo
        secondDoctorModel.position.set(10, 0, 15);
        secondDoctorModel.scale.set(1.5, 1.5, 1.5);
        secondDoctorModel.rotation.set(0, Math.PI / 2, 0);

        secondDoctorModel.castShadow = true;
        secondDoctorModel.receiveShadow = true;

        secondDoctorModel.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });

        this.scene.add(secondDoctorModel);

        // Verifique se o modelo tem animações
        if (gltf.animations && gltf.animations.length) {
          gltf.animations.forEach((animation) => {
            const mixer = new THREE.AnimationMixer(secondDoctorModel);
            const action = mixer.clipAction(animation);

            // Defina a velocidade da animação (timeScale)
            action.timeScale = 0.5; // Valor < 1 torna a animação mais lenta (mais tempo de duração)
            action.play(); // Inicia a animação
            this.mixers.push(mixer); // Adiciona o mixer ao array
          });
        }
      },
      undefined,
      (err) => {
        console.error('Error loading walking doctor model:', err);
      }
    );
  }


  loadFilledRoomModels(xCoord: number, zCoord: number, roomStatus: string, angle: number, roomId: number, isRotated: boolean): void {
    this.loader.load(
      '/assets/simple_hospital_bed.glb',
      (gltf: GLTF) => {
        const bedModel = gltf.scene;
        console.log('Bed model loaded:', bedModel);
        bedModel.position.set(xCoord, 1, 7 + zCoord);
        bedModel.scale.set(0.0099, 0.015, 0.0099);
        bedModel.rotation.set(0, Math.PI / 20 + Math.PI, 0);
        bedModel.rotation.y += angle - 0.15;
        bedModel.castShadow = true;

        // Associar o ID do quarto ao modelo da cama
        bedModel.userData['roomId'] = roomId;

        if (isRotated) {
          // Ajustar posição para que a rotação não desloque o modelo
          bedModel.rotation.y = Math.PI; // 180 graus
          bedModel.position.z = - 7 + zCoord;
        }

        // Adicionar sombra a todos os meshes dentro do modelo
        bedModel.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            console.log(`Objeto: ${object.name}, Posição:`, object.position);
            object.castShadow = true;
            object.receiveShadow = true;

            // Propagar o ID do quarto para os objetos internos
            object.userData['roomId'] = roomId;
          }
        });

        this.scene.add(bedModel);
      },
      undefined,
      (err: unknown) => console.error('Error loading bed model:', err)
    );

  if (roomStatus === 'Occupied') {
      this.loader.load(
        '/assets/doctor-3d-model.glb',
        (gltf: GLTF) => {
          const medicModel = gltf.scene;
          console.log('Doctor model loaded:', medicModel);
          medicModel.position.set(xCoord + 0.9, 0, zCoord + 0.3 + 7);
          medicModel.scale.set(0.014, 0.014, 0.014);
          medicModel.rotation.set(0, Math.PI / 2 + Math.PI, 0);

          medicModel.castShadow = true;
          medicModel.receiveShadow = true;

          if (isRotated) {
            // Ajustar posição para que a rotação não desloque o modelo
            medicModel.position.z = zCoord - 0.3 - 7;
          }


          medicModel.traverse((object) => {
            if (object instanceof THREE.Mesh) {
              object.castShadow = true;
              object.receiveShadow = true;
            }
          });

          this.scene.add(medicModel);
        },
        undefined,
        (err) => {
          console.error('Error loading doctor model:', err);
        }
      );
      this.loader.load(
        '/assets/human-3d-model.glb',
        (gltf: GLTF) => {
          const patientModel = gltf.scene;
          console.log('Human model loaded:', patientModel);
          patientModel.position.set(xCoord - 0.09, 1.7, zCoord + 7);
          patientModel.scale.set(1.3, 1.3, 1.3);
          patientModel.rotation.x = Math.PI / 2;
          patientModel.rotation.z = Math.PI;
          patientModel.rotation.y = Math.PI;

          // Additional rotation for the human model
          patientModel.rotation.z += angle;

          patientModel.castShadow = true;

          if (isRotated) {
            // Ajustar posição para que a rotação não desloque o modelo
            patientModel.rotation.y = Math.PI; // 180 graus
            patientModel.position.z = zCoord - 6;
          }

          patientModel.traverse((object) => {
            if (object instanceof THREE.Mesh) {
              object.castShadow = true;
              object.receiveShadow = true;
            }
          });
          this.scene.add(patientModel);
        },
        undefined,
        (err: unknown) => console.error('Error loading 3D model:', err)
      );
    }
  }

  onMouseClick(event: MouseEvent): void {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);

    const intersects = this.raycaster.intersectObjects(this.scene.children, true); // Inclui objetos filhos

    if (intersects.length > 0) {
      const object = intersects[0].object; // Primeiro objeto intersectado
      console.log('Objeto selecionado:', object.name);

      // Sobe na hierarquia para encontrar o objeto principal com um Room ID
      let parent = object;
      while (parent.parent) {
        if (parent.userData['roomId'] !== undefined || parent.userData['room']) {
          break;
        }
        parent = parent.parent;
      }

      // Verifica se o objeto é associado a um quarto
      if (parent.userData['roomId'] !== undefined) {
        const roomId = parent.userData['roomId'];
        console.log('Objeto associado ao quarto ID:', roomId);
        this.fetchRoomDetails(roomId); // Busca os detalhes do quarto associado

        // Anima a câmera para o objeto clicado
        const globalPosition = new THREE.Vector3();
        object.getWorldPosition(globalPosition);
        const targetPosition = new THREE.Vector3(
          globalPosition.x,
          globalPosition.y,
          globalPosition.z
        );
        this.animateCameraTo(targetPosition);
      } else if (parent.userData['room']) {
        // Para outros objetos associados ao quarto
        this.selectedObject = parent;
        const globalPosition = new THREE.Vector3();
        object.getWorldPosition(globalPosition);
        const targetPosition = new THREE.Vector3(
          globalPosition.x,
          globalPosition.y,
          globalPosition.z
        );
        this.animateCameraTo(targetPosition);
      } else {
        this.selectedObject = null;
        console.log('Nenhuma cama ou sala associada encontrada.');
      }
    } else {
      console.log('Nenhuma interseção detectada!');
      this.selectedObject = null; // Limpa o estado se não houver seleção
    }
  }

  animateCameraTo(targetPosition: THREE.Vector3): void {
    const startPosition = this.camera.position.clone();
    const startLookAt = this.controls.target.clone(); // Ponto inicial do olhar da câmera

    // Defina uma posição final ajustada para manter uma distância mínima
    const offset = new THREE.Vector3(0, 2, 3); // Adicione um deslocamento para cima e para trás
    const finalPosition = targetPosition.clone().add(offset);

    const targetLookAt = targetPosition.clone(); // Ponto para olhar (centro do quarto)

    const duration = 1.5; // Duração da animação em segundos
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      const t = Math.min(elapsedTime / duration, 1); // Normaliza o tempo (0 a 1)

      // Interpolação linear para a posição da câmera
      this.camera.position.lerpVectors(startPosition, finalPosition, t);

      // Interpolação para o ponto de foco (olhar para o centro do quarto)
      const lookAt = new THREE.Vector3();
      lookAt.lerpVectors(startLookAt, targetLookAt, t);
      this.controls.target.copy(lookAt);

      // Atualiza os controles e renderiza a cena
      this.controls.update();
      this.renderer.render(this.scene, this.camera);

      if (t < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }



  toggleOverlay(): void {
    // Alterna a visibilidade do overlay
    this.overlayVisible = !this.overlayVisible;

    if (this.overlayVisible) {
      // Quando o overlay estiver visível, exibe as informações do quarto
      if (this.selectedRoom) {
        console.log('Exibindo informações do quarto:', this.selectedRoom);
        // Aqui você pode atualizar o conteúdo do overlay com as informações de 'this.selectedRoom'
        // Por exemplo, atualizando uma área do UI com o nome, descrição, etc. do quarto
      } else {
        console.log('Nenhum quarto selecionado.');
      }
    } else {
      // Se o overlay estiver fechado, limpa as informações do quarto
      console.log('Fechando o overlay');
    }
  }




  fetchRoomDetails(roomId: number): void {
    this.http.get<Room>(`http://localhost:5265/api/rooms/${roomId}`).subscribe(
      (room) => {
        this.selectedRoom = room;  // Armazena os detalhes do quarto selecionado
        console.log('Detalhes do quarto carregados:', room);

        // Se o overlay não estiver visível, o torna visível automaticamente
        if (!this.overlayVisible) {
          this.overlayVisible = true; // Exibe o overlay
        }
      },
      (error) => {
        console.error('Erro ao carregar detalhes do quarto:', error);
      }
    );
  }


  handleKeyDown(event: KeyboardEvent): void {
    if (event.key.toLowerCase() === 'i') {
      this.toggleOverlay();  // Alterna a visibilidade do overlay
    }
  }
  animate(): void {
    const clock = new THREE.Clock(); // Relógio para medir o tempo entre frames

    this.ngZone.runOutsideAngular(() => {
      const renderLoop = () => {
        requestAnimationFrame(renderLoop);

        const delta = clock.getDelta(); // Tempo desde o último frame

        // Atualize todos os mixers de animação
        if (this.mixers.length > 0) {
          this.mixers.forEach((mixer) => mixer.update(delta));
        }

        // Atualize os controles
        this.controls.update();

        // Renderize a cena
        this.renderer.render(this.scene, this.camera);
      };
      renderLoop();
    });
  }
}
