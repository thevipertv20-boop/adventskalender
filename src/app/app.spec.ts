import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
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

  it('should close an open door when the image is clicked', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const door = compiled.querySelectorAll<HTMLButtonElement>('.door')[0];

    door.click();
    await fixture.whenStable();
    const image = door.querySelector<HTMLImageElement>('img');
    expect(image?.getAttribute('src')).toBe('bilder/tuer-1.webp');
    expect(door.getAttribute('aria-label')).toBe('Türchen 1 schließen');

    image!.click();
    await fixture.whenStable();
    expect(door.querySelector('img')).toBeNull();
    expect(door.querySelector('.number')?.textContent?.trim()).toBe('1');
    expect(door.getAttribute('aria-label')).toBe('Türchen 1 öffnen, schon entdeckt');
  });

  it('should render the snow blanket below the calendar', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const blanket = compiled.querySelector('.snow-blanket');
    expect(blanket?.getAttribute('aria-hidden')).toBe('true');
    expect(compiled.querySelector('main')?.nextElementSibling).toBe(blanket);
  });

  it('should count discovered doors only once and save them', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const progress = () => compiled.querySelector('.progress')?.textContent?.trim();
    expect(progress()).toBe('0 von 24 Türchen entdeckt');

    const door = compiled.querySelectorAll<HTMLButtonElement>('.door')[2];
    door.click();
    await fixture.whenStable();
    expect(progress()).toBe('1 von 24 Türchen entdeckt');

    door.click();
    await fixture.whenStable();
    door.click();
    await fixture.whenStable();
    expect(door.querySelector('img')).not.toBeNull();
    expect(progress()).toBe('1 von 24 Türchen entdeckt');
    expect(JSON.parse(localStorage.getItem('adventskalender-entdeckt')!)).toEqual([3]);
  });

  it('should start with closed doors but keep the discovered count', async () => {
    localStorage.setItem('adventskalender-entdeckt', JSON.stringify([1, 5, 5, 99, 'x']));
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.progress')?.textContent?.trim()).toBe(
      '2 von 24 Türchen entdeckt',
    );
    expect(compiled.querySelectorAll('.door img').length).toBe(0);
  });

  it('should take over the old saved progress', async () => {
    localStorage.setItem('adventskalender-geoeffnet', JSON.stringify([2, 4, 6]));
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.progress')?.textContent?.trim()).toBe(
      '3 von 24 Türchen entdeckt',
    );
    expect(localStorage.getItem('adventskalender-geoeffnet')).toBeNull();
  });

  it('should show stars only when door 24 is discovered for the first time', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const door24 = compiled.querySelectorAll<HTMLButtonElement>('.door')[23];

    door24.click();
    await fixture.whenStable();
    expect(door24.querySelectorAll('.star').length).toBe(8);

    door24.click();
    await fixture.whenStable();
    expect(door24.querySelector('img')).toBeNull();

    door24.click();
    await fixture.whenStable();
    expect(door24.querySelector('img')).not.toBeNull();
    expect(door24.querySelectorAll('.star').length).toBe(0);
  });

  it('should not show stars for door 24 if it was discovered before', async () => {
    localStorage.setItem('adventskalender-entdeckt', JSON.stringify([24]));
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const door24 = compiled.querySelectorAll<HTMLButtonElement>('.door')[23];
    door24.click();
    await fixture.whenStable();
    expect(door24.querySelector('img')).not.toBeNull();
    expect(door24.querySelectorAll('.star').length).toBe(0);
  });
});
