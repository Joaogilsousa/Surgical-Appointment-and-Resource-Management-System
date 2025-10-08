// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { GoogleSigninComponent } from './google-signin.component';
//
// describe('GoogleSigninComponent', () => {
//   let component: GoogleSigninComponent;
//   let fixture: ComponentFixture<GoogleSigninComponent>;
//
//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [GoogleSigninComponent],
//     }).compileComponents();
//   });
//
//   beforeEach(() => {
//     fixture = TestBed.createComponent(GoogleSigninComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });
//
//   it('should create the component', () => {
//     expect(component).toBeTruthy();
//   });
//
//   it('should redirect to the correct URL when handleGoogleLogin is called', () => {
//     const mockLocation = { href: '' };
//     spyOnProperty(window, 'location', 'get').and.returnValue(mockLocation);
//     spyOnProperty(window, 'location', 'set').and.callFake((url: string) => {
//       mockLocation.href = url;
//     });
//
//     component.handleGoogleLogin();
//
//     expect(mockLocation.href).toBe('http://localhost:5265/Login/login');
//   });
//
//   it('should have a loginWithGoogle EventEmitter', () => {
//     expect(component.loginWithGoogle).toBeDefined();
//     expect(component.loginWithGoogle.emit).toBeDefined();
//   });
// });
