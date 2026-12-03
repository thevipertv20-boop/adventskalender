import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdventDoor } from './advent-door';

describe('AdventDoor', () => {
  let fixture: ComponentFixture<AdventDoor>;
  let button: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AdventDoor] }).compileComponents();
    fixture = TestBed.createComponent(AdventDoor);
    fixture.componentRef.setInput('number', 7);
    fixture.componentRef.setInput('image', 'bilder/tuer-7.webp');
    await fixture.whenStable();
    button = fixture.nativeElement.querySelector('button');
  });

  it('should show the number while closed', () => {
    expect(button.querySelector('.number')?.textContent?.trim()).toBe('7');
    expect(button.querySelector('img')).toBeNull();
    expect(button.getAttribute('aria-label')).toBe('Türchen 7 öffnen');
  });

  it('should show the image while open', async () => {
    fixture.componentRef.setInput('open', true);
    await fixture.whenStable();
    expect(button.querySelector('img')?.getAttribute('src')).toBe('bilder/tuer-7.webp');
    expect(button.getAttribute('aria-label')).toBe('Türchen 7 schließen');
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });

  it('should mark a discovered closed door', async () => {
    fixture.componentRef.setInput('discovered', true);
    await fixture.whenStable();
    expect(button.classList).toContain('discovered');
    expect(button.getAttribute('aria-label')).toBe('Türchen 7 öffnen, schon entdeckt');
  });

  it('should emit toggled on click', () => {
    let emitted = 0;
    fixture.componentInstance.toggled.subscribe(() => emitted++);
    button.click();
    expect(emitted).toBe(1);
  });
});
