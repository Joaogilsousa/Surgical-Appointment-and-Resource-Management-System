import { Component, OnInit, ElementRef, AfterViewInit, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule, NgClass, NgIf } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import * as THREE from 'three';
import { NgZone } from '@angular/core';
import { GLTF, GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

interface Room {
  id: number;
  name: string;
  isOccupied: boolean;
  dimensions: { width: number; height: number };
  position: { x: number; y: number };
}

@Component({
  selector: 'app-3d-floor',
  templateUrl: './3d-floor.component.html',
  standalone: true,
  imports: [NgClass, NgIf, CommonModule],
  styleUrls: ['./3d-floor.component.scss']
})
export class ThreeDVisualzationComponent implements OnInit, AfterViewInit {
  rooms: Room[] = [];
  private loader!: GLTFLoader;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private textureLoader!: THREE.TextureLoader;
  private controls!: OrbitControls;

  constructor(
    private http: HttpClient,
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone // Adicione NgZone ao construtor
  ) {
  }

  ngOnInit(): void {
    console.log('Modolo de visualizção 3D iniciado');
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeThreeJS();  // Inicializa Three.js
      setTimeout(() => {
        this.loadRooms();
      }, 200);  // Dá algum tempo para garantir que o Three.js seja inicializado
    }
  }

  loadRooms(): void {
    console.log('loadRooms called');
    this.http.get<{ rooms: Room[] }>('/assets/layout.json').subscribe(
      data => {
        console.log('Rooms data loaded:', data);
        if (Array.isArray(data.rooms)) {
          this.rooms = data.rooms;
          this.generateHospitalRooms();  // Garantir criação das salas apenas no cliente
        } else {
          console.error('Data is not an array:', data.rooms);
        }
      },
      error => {
        console.error('Failed to load layout.json:', error);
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

      // Inicializar OrbitControls
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true; // Suaviza a rotação
      this.controls.dampingFactor = 0.1;
      this.controls.enablePan = false; // Desabilita movimento lateral
      this.controls.enableZoom = true; // Habilita zoom
      this.controls.mouseButtons = {
        LEFT: THREE.MOUSE.LEFT, // Botão esquerdo: não usado por enquanto
        MIDDLE: THREE.MOUSE.DOLLY, // Zoom (Dolly)
        RIGHT: THREE.MOUSE.ROTATE // Orbit (Rotação)
      };

      // Adiciona o piso à cena
      const floorTexture = this.textureLoader.load('/assets/ht2.jpg');
      floorTexture.wrapS = THREE.RepeatWrapping;
      floorTexture.wrapT = THREE.RepeatWrapping;
      floorTexture.repeat.set(10, 10);

      const floorGeometry = new THREE.PlaneGeometry(100, 50);
      const floorMaterial = new THREE.MeshStandardMaterial({ map: floorTexture });
      const floorMesh = new THREE.Mesh(floorGeometry, floorMaterial);
      floorMesh.position.set(40, 0, 10);
      floorMesh.rotation.x = -Math.PI / 2;
      this.scene.add(floorMesh);

      // Iluminação
      this.initializeLighting();

      floorMesh.receiveShadow = true; // Ativar recepção de sombras no chão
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
    const primaryLight = new THREE.DirectionalLight(0xffffff, 0.8);
    primaryLight.position.set(20, 40, 20);
    primaryLight.castShadow = true;
    primaryLight.shadow.mapSize.width = 2048;
    primaryLight.shadow.mapSize.height = 2048;
    primaryLight.shadow.camera.near = 0.5;
    primaryLight.shadow.camera.far = 100;
    primaryLight.shadow.camera.left = -20;
    primaryLight.shadow.camera.right = 20;
    primaryLight.shadow.camera.top = 20;
    primaryLight.shadow.camera.bottom = -20;
    this.scene.add(primaryLight);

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
    primaryLight.shadow.bias = -0.0001; // Corrigir artefatos de sombra
    primaryLight.shadow.radius = 2;     // Suavizar as bordas das sombras
  }


  generateHospitalRooms(): void {
    console.log('createRoomsInScene executado');

    const spacingBetweenRooms = 0; // Sem espaçamento entre salas (encostadas)
    const openingWidth = 2; // Largura das portas
    const wallHeight = 5.6; // Altura das paredes
    const wallDepth = 0.2; // Espessura das paredes

    const textureLoader = new THREE.TextureLoader();
    const wallTexture = textureLoader.load('/assets/wall_texr.jpg');

    const roomWidth = 12; // Largura padrão da sala
    const roomDepth = 10; // Profundidade padrão da sala

    this.rooms.forEach((room, index) => {
      if (room && room.dimensions?.width && room.dimensions?.height) {
        console.log('Adicionando sala ao cenário:', room);

        // Calcula as posições para alinhar as salas em uma linha
        const positionX = index * (roomWidth + spacingBetweenRooms); // Salas alinhadas horizontalmente
        const positionZ = 0; // Todas as salas alinhadas no mesmo eixo Z (próximas à parede traseira)

        const wallMaterial = new THREE.MeshStandardMaterial({ map: wallTexture });

        // Adicionar as paredes do quarto
        this.Walls(
          positionX,
          positionZ,
          roomWidth,
          roomDepth,
          openingWidth,
          wallHeight,
          wallDepth,
          wallMaterial
        );

        // Adicionar outros elementos na sala
        this.loadEntranceModel(positionX, positionZ, roomDepth, wallDepth);
        this.loadVentPanelModel(positionX, positionZ, roomDepth, 0);
        this.loadFilledRoomModels(positionX, positionZ, room.isOccupied, 0);

        // Adicionar o relógio na sala
        this.loadWallClockModel(positionX, positionZ, wallHeight, roomDepth);
      }
    });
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
    wallMaterial: THREE.MeshStandardMaterial
  ): void {
    // Parede traseira (posterior)
    const rearWallGeometry = new THREE.BoxGeometry(roomWidth, wallHeight, wallThickness);
    const rearWall = new THREE.Mesh(rearWallGeometry, wallMaterial);
    rearWall.position.set(posX, wallHeight / 2, posZ - roomHeight / 2);
    rearWall.castShadow = true;
    rearWall.receiveShadow = true;
    this.scene.add(rearWall);

    // Parede lateral esquerda
    const sideWallLeftGeometry = new THREE.BoxGeometry(wallThickness, wallHeight, roomHeight);
    const sideWallLeft = new THREE.Mesh(sideWallLeftGeometry, wallMaterial);
    sideWallLeft.position.set(posX - roomWidth / 2, wallHeight / 2, posZ);
    sideWallLeft.castShadow = true;
    sideWallLeft.receiveShadow = true;
    this.scene.add(sideWallLeft);

    // Parede lateral direita
    const sideWallRightGeometry = new THREE.BoxGeometry(wallThickness, wallHeight, roomHeight);
    const sideWallRight = new THREE.Mesh(sideWallRightGeometry, wallMaterial);
    sideWallRight.position.set(posX + roomWidth / 2, wallHeight / 2, posZ);
    sideWallRight.castShadow = true;
    sideWallRight.receiveShadow = true;
    this.scene.add(sideWallRight);

    // Paredes frontais com abertura para porta
    const partialWallWidth = (roomWidth - doorWidth) / 2;

    const frontWallLeftGeometry = new THREE.BoxGeometry(partialWallWidth + wallThickness, wallHeight, wallThickness);
    const frontWallLeft = new THREE.Mesh(frontWallLeftGeometry, wallMaterial);
    frontWallLeft.position.set(posX - roomWidth / 2 + partialWallWidth / 2, wallHeight / 2, posZ + roomHeight / 2);
    frontWallLeft.castShadow = true;
    frontWallLeft.receiveShadow = true;
    this.scene.add(frontWallLeft);

    const frontWallRightGeometry = new THREE.BoxGeometry(partialWallWidth + wallThickness, wallHeight, wallThickness);
    const frontWallRight = new THREE.Mesh(frontWallRightGeometry, wallMaterial);
    frontWallRight.position.set(posX + roomWidth / 2 - partialWallWidth / 2, wallHeight / 2, posZ + roomHeight / 2);
    frontWallRight.castShadow = true;
    frontWallRight.receiveShadow = true;
    this.scene.add(frontWallRight);
  }


  loadEntranceModel(xCoord: number, zCoord: number, height: number, thickness: number): void {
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
        entranceMesh.rotation.y = 2 * Math.PI;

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


  loadVentPanelModel(xCoord: number, zCoord: number, ceilingHeight: number, angle: number): void {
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
          zCoord + ceilingHeight / 2 + 2.7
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

        this.scene.add(ventilationPanel);
      },
      undefined,
      (err: unknown) =>
        console.error('Error loading ventilation panel model:', err)
    );
  }


  loadWallClockModel(xCoord: number, zCoord: number, wallHeight: number, roomDepth: number): void {
    this.loader.load(
      '/assets/wall_clock.glb', // Modelo do relógio
      (gltf: GLTF) => {
        const wallClock = gltf.scene;
        console.log('Wall clock model loaded:', wallClock);

        // Nova posição: encostado à parede oposta
        wallClock.position.set(
          xCoord,
          wallHeight / 2 + 1, // Mantém uma altura mais baixa
          zCoord - roomDepth / 2 + 0.1 // Ajusta para a parede oposta
        );

        wallClock.scale.set(0.2, 0.2, 0.2); // Reduz o tamanho do relógio
        wallClock.rotation.y = 0; // Ajusta a rotação para alinhar com a parede oposta

        // Ativa sombras
        wallClock.castShadow = true;
        wallClock.receiveShadow = true;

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




  loadFilledRoomModels(xCoord: number, zCoord: number, hasOccupants: boolean, angle: number): void {
    this.loader.load(
      '/assets/simple_hospital_bed.glb',
      (gltf: GLTF) => {
        const bedModel = gltf.scene;
        console.log('Bed model loaded:', bedModel);
        bedModel.position.set(xCoord, 1, zCoord);
        bedModel.scale.set(0.0099, 0.015, 0.0099);
        bedModel.rotation.set(0, Math.PI / 20 + Math.PI, 0);
        bedModel.rotation.y += angle - 0.15;
        bedModel.castShadow = true;
        bedModel.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });
        this.scene.add(bedModel);
      },
      undefined,
      (err: unknown) => console.error('Error loading bed model:', err)
    );

    if (hasOccupants) {
      this.loader.load(
        '/assets/doctor-3d-model.glb',
        (gltf: GLTF) => {
          const medicModel = gltf.scene;
          console.log('Doctor model loaded:', medicModel);
          medicModel.position.set(xCoord + 0.9, 0, zCoord + 0.3);
          medicModel.scale.set(0.014, 0.014, 0.014);
          medicModel.rotation.set(0, Math.PI / 2 + Math.PI, 0);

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

      this.loader.load(
        '/assets/human-3d-model.glb',
        (gltf: GLTF) => {
          const patientModel = gltf.scene;
          console.log('Human model loaded:', patientModel);
          patientModel.position.set(xCoord - 0.09, 1.7, zCoord + 1);
          patientModel.scale.set(1.3, 1.3, 1.3);
          patientModel.rotation.x = Math.PI / 2;
          patientModel.rotation.z = Math.PI;
          patientModel.rotation.y = Math.PI;

          // Additional rotation for the human model
          patientModel.rotation.z += angle;

          patientModel.castShadow = true;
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

  animate(): void {
    this.ngZone.runOutsideAngular(() => {
      const renderLoop = () => {
        requestAnimationFrame(renderLoop);
        this.controls.update(); // Atualiza os controles a cada frame
        this.renderer.render(this.scene, this.camera);
      };
      renderLoop();
    });
  }
}
