import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render 24 doors', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.door').length).toBe(24);
  });

  it('should show an image after clicking a door', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const door = compiled.querySelectorAll<HTMLButtonElement>('.door')[4];
    door.click();
    await fixture.whenStable();
    expect(door.querySelector('img')?.getAttribute('src')).toBe('bilder/tuer-5.webp');
  });

  it('should render decorative snowflakes', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const snow = compiled.querySelector('.snow');
    expect(snow?.getAttribute('aria-hidden')).toBe('true');
    expect(compiled.querySelectorAll('.flake').length).toBe(40);
  });

  it('should open and close the large image view', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const door = compiled.querySelectorAll<HTMLButtonElement>('.door')[0];

    door.click(); // Türchen öffnen
    await fixture.whenStable();
    expect(compiled.querySelector('.lightbox')).toBeNull();

    door.click(); // große Ansicht
    await fixture.whenStable();
    expect(compiled.querySelector('.lightbox-image')?.getAttribute('src')).toBe('bilder/tuer-1.webp');

    // Klick auf das Bild schließt nicht
    compiled.querySelector<HTMLImageElement>('.lightbox-image')!.click();
    await fixture.whenStable();
    expect(compiled.querySelector('.lightbox')).not.toBeNull();

    // X schließt
    compiled.querySelector<HTMLButtonElement>('.lightbox-close')!.click();
    await fixture.whenStable();
    expect(compiled.querySelector('.lightbox')).toBeNull();

    // Escape schließt
    door.click();
    await fixture.whenStable();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(compiled.querySelector('.lightbox')).toBeNull();

    // Klick auf den Hintergrund schließt
    door.click();
    await fixture.whenStable();
    compiled.querySelector<HTMLElement>('.lightbox')!.click();
    await fixture.whenStable();
    expect(compiled.querySelector('.lightbox')).toBeNull();
  });

  it('should render the snow blanket below the calendar', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const blanket = compiled.querySelector('.snow-blanket');
    expect(blanket?.getAttribute('aria-hidden')).toBe('true');
    expect(compiled.querySelector('main')?.nextElementSibling).toBe(blanket);
  });
});
