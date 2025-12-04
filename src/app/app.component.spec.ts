import { provideHttpClient } from "@angular/common/http";
import { Component, signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ActivatedRoute, RouterOutlet } from "@angular/router";
import { AppComponent } from "./app.component";
import { PokemonService } from "./core/services/pokemon/pokemon.service"; // Update with correct path

@Component({
  selector: "app-header",
  template: "",
  standalone: true,
})
class MockHeaderComponent {}

class MockPokemonService {
  pokemons = signal<any[]>([]);
  isLoading = signal<boolean>(false);
  sort = signal<string>("ID");
  currentRegion = signal<any>("kanto");

  regionRanges = {
    kanto: { start: 0, end: 150, title: "Kanto Region" },
    johto: { start: 151, end: 250, title: "Johto Region" },
    hoenn: { start: 251, end: 385, title: "Hoenn Region" },
    sinnoh: { start: 386, end: 492, title: "Sinnoh Region" },
    unova: { start: 493, end: 648, title: "Unova Region" },
    kalos: { start: 649, end: 720, title: "Kalos Region" },
    alola: { start: 721, end: 808, title: "Alola Region" },
    galar: { start: 809, end: 897, title: "Galar Region" },
  };

  currentRegionRange = signal(this.regionRanges["kanto"]);

  loadPokemons() {
  }

  changeRegion() {
  }

  getPokemonTypeColors(color: string): string {
    return "#ff0000cc"; 
  }

  fetchPokemon() {
    return { subscribe: () => {} };
  }

  fetchPokemonSpecies() {
    return { subscribe: () => {} };
  }

  fetchEvolutionChain() {
    return { subscribe: () => {} };
  }

  getEvolutionChain() {
    return [];
  }

  isValidRegion() {
    return true;
  }
}

describe("AppComponent", () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;
  let mockPokemonService: MockPokemonService;

  beforeEach(async () => {
    mockPokemonService = new MockPokemonService();

    await TestBed.configureTestingModule({
      imports: [AppComponent, MockHeaderComponent, RouterOutlet],
      providers: [
        provideHttpClient(),
        { provide: PokemonService, useValue: mockPokemonService },
        { provide: ActivatedRoute, useValue: {} },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create the app", () => {
    expect(component).toBeTruthy();
  });

  it("should have the correct title", () => {
    expect(component.title).toEqual("pokédex");
  });

  it("should initialize showScrollToTop as false", () => {
    expect(component.showScrollToTop).toBeFalse();
  });

  describe("onScroll", () => {
    it("should set showScrollToTop to true when scrollTop > 200", () => {
      component.cardContainer = {
        nativeElement: {
          scrollTop: 250,
        },
      } as any;

      component.onScroll();

      expect(component.showScrollToTop).toBeTrue();
    });

    it("should set showScrollToTop to false when scrollTop <= 200", () => {
      component.cardContainer = {
        nativeElement: {
          scrollTop: 150,
        },
      } as any;
      component.showScrollToTop = true;

      component.onScroll();

      expect(component.showScrollToTop).toBeFalse();
    });
  });

  describe("scrollToTop", () => {
    it("should set scrollTop to 0 when cardContainer exists", () => {
      const mockNativeElement = { scrollTop: 500 };
      component.cardContainer = {
        nativeElement: mockNativeElement,
      } as any;

      component.scrollToTop();

      expect(mockNativeElement.scrollTop).toBe(0);
    });

    it("should not throw error when cardContainer is undefined", () => {
      component.cardContainer = undefined as any;

      expect(() => component.scrollToTop()).not.toThrow();
    });
  });

  it("should handle scroll events and update showScrollToTop", () => {
    const mockNativeElement = { scrollTop: 0 };
    component.cardContainer = { nativeElement: mockNativeElement } as any;

    expect(component.showScrollToTop).toBeFalse();

    mockNativeElement.scrollTop = 250;

    component.onScroll();

    expect(component.showScrollToTop).toBeTrue();

    mockNativeElement.scrollTop = 50;
    component.onScroll();
    expect(component.showScrollToTop).toBeFalse();
  });
});
