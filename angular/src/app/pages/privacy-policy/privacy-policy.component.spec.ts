import { TestBed, ComponentFixture, waitForAsync } from '@angular/core/testing';
import { HomeComponent } from '../home/home.component';
import { SocialAuthService, SocialUser } from '@abacritt/angularx-social-login';
import { of, Subscription } from 'rxjs';
import { GoogleSigninComponent } from '../../components/google-signin/google-signin.component';
import { NgOptimizedImage } from '@angular/common';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let authService: SocialAuthService;

  const mockAuthService = {
    authState: of({ id: '123', name: 'Test User' } as SocialUser),
  };

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [HomeComponent, GoogleSigninComponent, NgOptimizedImage],
      providers: [{ provide: SocialAuthService, useValue: mockAuthService }],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(SocialAuthService);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should subscribe to authState on initialization', () => {
    spyOn(authService.authState, 'subscribe').and.callThrough();
    component.ngOnInit();
    expect(authService.authState.subscribe).toHaveBeenCalled();
  });

  it('should log user information from authState', () => {
    const consoleSpy = spyOn(console, 'log');
    component.ngOnInit();
    expect(consoleSpy).toHaveBeenCalledWith('user', jasmine.objectContaining({ id: '123', name: 'Test User' }));
  });

  it('should unsubscribe on component destruction', () => {
    component.authSubscription = new Subscription();
    spyOn(component.authSubscription, 'unsubscribe');
    component.ngOnDestroy();
    expect(component.authSubscription.unsubscribe).toHaveBeenCalled();
  });

  it('should trigger click on googleWrapper when googleSignin is called', () => {
    const googleWrapperMock = { click: jasmine.createSpy('click') };
    component.googleSignin(googleWrapperMock);
    expect(googleWrapperMock.click).toHaveBeenCalled();
  });
});
