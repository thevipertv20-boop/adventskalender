import { TestBed } from '@angular/core/testing';
import { DoorProgressService } from './door-progress.service';

describe('DoorProgressService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('should discover a door only once', () => {
    const service = TestBed.inject(DoorProgressService);
    expect(service.discover(7)).toBe(true);
    expect(service.discover(7)).toBe(false);
    expect(service.count()).toBe(1);
    expect(JSON.parse(localStorage.getItem('adventskalender-entdeckt')!)).toEqual([7]);
  });

  it('should ignore invalid saved values', () => {
    localStorage.setItem('adventskalender-entdeckt', JSON.stringify([3, 3, 0, 25, 2.5, 'x']));
    const service = TestBed.inject(DoorProgressService);
    expect(service.discoveredDoors()).toEqual([3]);
  });

  it('should recover from broken saved data', () => {
    localStorage.setItem('adventskalender-entdeckt', '{kaputt');
    const service = TestBed.inject(DoorProgressService);
    expect(service.count()).toBe(0);
  });
});
