import { signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Pokemon } from "../../../../../core/models/pokemon-details.model";
import { PokemonService } from "../../../../../core/services/pokemon/pokemon.service";
import { PokemonCardsComponent } from "./pokemon-cards.component";

describe("PokemonCardsComponent", () => {
  let component: PokemonCardsComponent;
  let fixture: ComponentFixture<PokemonCardsComponent>;
  let pokemonServiceSpy: jasmine.SpyObj<PokemonService>;

  const mockPokemonSingleType: Pokemon = {
    id: 1,
    name: "bulbasaur",
    types: [
      {
        type: {
          name: "grass",
          slot: 1,
        },
      },
    ],
    stats: [
      {
        base_stat: 45,
        stat: { name: "hp" },
      },
    ],
    sprites: {
      other: {
        "official-artwork": {
          front_default: "https://example.com/bulbasaur.png",
        },
      },
    },
  };

  const mockPokemonDualType: Pokemon = {
    id: 1,
    name: "bulbasaur",
    types: [
      {
        type: {
          name: "grass",
          slot: 1,
        },
      },
      {
        type: {
          name: "poison",
          slot: 2,
        },
      },
    ],
    stats: [
      {
        base_stat: 45,
        stat: { name: "hp" },
      },
    ],
    sprites: {
      other: {
        "official-artwork": {
          front_default: "https://example.com/bulbasaur.png",
        },
      },
    },
  };

  beforeEach(async () => {
    pokemonServiceSpy = jasmine.createSpyObj("PokemonService", [
      "getPokemonTypeColors",
    ]);

    pokemonServiceSpy.getPokemonTypeColors.and.callFake((color: string) => {
      const colors: Record<string, string> = {
        grass: "#78C850cc",
        poison: "#A040A0cc",
      };
      return colors[color] || "";
    });

    await TestBed.configureTestingModule({
      imports: [PokemonCardsComponent],
      providers: [{ provide: PokemonService, useValue: pokemonServiceSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonCardsComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("pokemonTypeColors", () => {
    it("should call pokemonService.getPokemonTypeColors with the provided color", () => {
      component.pokemonTypeColors("grass");
      expect(pokemonServiceSpy.getPokemonTypeColors).toHaveBeenCalledWith(
        "grass",
      );
    });

    it("should return the correct color from the service", () => {
      const result = component.pokemonTypeColors("grass");
      expect(result).toBe("#78C850cc");
    });
  });

  describe("getBoxShadowStyle", () => {
    it("should return a single-color box shadow for a Pokemon with one type", () => {
      TestBed.runInInjectionContext(() => {
        Object.defineProperty(component, "pokemon", {
          value: signal(mockPokemonSingleType),
        });
      });

      const result = component.getBoxShadowStyle();

      expect(pokemonServiceSpy.getPokemonTypeColors).toHaveBeenCalledWith(
        "grass",
      );

      expect(result).toBe("0rem 0rem 0.625rem 0.625rem #78C850cc");
    });

    it("should return a dual-color box shadow for a Pokemon with two types", () => {
      TestBed.runInInjectionContext(() => {
        Object.defineProperty(component, "pokemon", {
          value: signal(mockPokemonDualType),
        });
      });

      const result = component.getBoxShadowStyle();

      expect(pokemonServiceSpy.getPokemonTypeColors).toHaveBeenCalledWith(
        "grass",
      );
      expect(pokemonServiceSpy.getPokemonTypeColors).toHaveBeenCalledWith(
        "poison",
      );

      expect(result).toBe(
        "-0.3rem -0.3rem 0.625rem 0.3rem #78C850cc, 0.3rem 0.3rem 0.625rem 0.3rem #A040A0cc",
      );
    });

    it("should handle a Pokemon with no types", () => {
      const noTypesPokemon: Pokemon = {
        ...mockPokemonSingleType,
        types: [],
      };

      TestBed.runInInjectionContext(() => {
        Object.defineProperty(component, "pokemon", {
          value: signal(noTypesPokemon),
        });
      });

      const result = component.getBoxShadowStyle();

      expect(pokemonServiceSpy.getPokemonTypeColors).toHaveBeenCalledWith("");

      expect(result).toBe("0rem 0rem 0.625rem 0.625rem ");
    });

    it("should handle undefined pokemon", () => {
      TestBed.runInInjectionContext(() => {
        Object.defineProperty(component, "pokemon", {
          value: signal(undefined),
        });
      });

      const result = component.getBoxShadowStyle();

      expect(pokemonServiceSpy.getPokemonTypeColors).toHaveBeenCalledWith("");

      expect(result).toBe("0rem 0rem 0.625rem 0.625rem ");
    });
  });
});
