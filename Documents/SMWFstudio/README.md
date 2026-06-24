# SMWFstudio – strona internetowa

Statyczna strona-wizytówka firmy **SMWFstudio** (tworzenie stron internetowych, Lubliniec).
Zbudowana w czystym **HTML + CSS + JavaScript** – bez frameworków, bez backendu, bez bazy danych.

## Zawartość projektu

```
SMWFstudio/
├── index.html            # strona główna (cała treść + SEO + JSON-LD)
├── style.css             # style (responsywność, animacje, motyw)
├── script.js             # menu mobilne, pasek scrolla, animacje pojawiania
├── sitemap.xml           # mapa strony dla wyszukiwarek
├── robots.txt            # reguły dla robotów + wskazanie sitemapy
├── site.webmanifest      # manifest PWA / ikony
├── favicon.ico           # favicon w katalogu głównym (16/32/48/64 px)
├── README.md             # ten plik
└── assets/
    └── images/
        ├── logo.png              # logo (mark) – nagłówek/stopka
        ├── logo-google.png       # 512x512 – logo firmy do schema.org
        ├── og-image.png          # 1200x630 – podgląd linków (Open Graph)
        ├── favicon-48x48.png
        ├── favicon-96x96.png
        ├── favicon.png           # 192x192
        └── apple-touch-icon.png  # 180x180
```

## Uruchomienie lokalne

Ścieżki do plików są **względne**, więc stronę można obejrzeć na dwa sposoby:

1. **Najprościej – dwuklik:** otwórz plik `index.html` podwójnym kliknięciem
   w przeglądarce (działa bez żadnej instalacji). Mapa Google/OSM oraz podgląd
   linków wymagają internetu, ale cała reszta (style, logo, animacje) działa od razu.

2. **Z lokalnym serwerem** (opcjonalnie, najbliżej warunków produkcyjnych):

```bash
# w katalogu projektu
python3 -m http.server 8000
# następnie otwórz http://localhost:8000
```

## Publikacja

Wgraj całą zawartość folderu `SMWFstudio/` do katalogu głównego (root) hostingu
tak, aby `index.html` był pod adresem `https://smwfstudio.pl/`.

## Co warto uzupełnić / zmienić

Strona została przygotowana na podstawie przekazanych danych. Poniższe elementy
to placeholdery lub założenia, które łatwo dostosować:

- **Domena / canonical / Open Graph / sitemap / robots** – wszędzie użyto
  `https://smwfstudio.pl/`. Jeśli adres będzie inny, zmień go w:
  - `index.html` → `<link rel="canonical">`, znaczniki `og:*`, `twitter:*`,
    oraz w obu blokach `application/ld+json`,
  - `sitemap.xml` → `<loc>`,
  - `robots.txt` → linia `Sitemap:`.
- **Logo** – nie dostarczono logo, więc przygotowano estetyczny, wektorowo
  generowany znak (gradient fiolet → cyjan z symbolem `</>`) na przezroczystym
  tle. Aby podmienić, zastąp pliki w `assets/images/` (zachowaj te same nazwy
  i rozmiary). `logo.png` ma przezroczyste tło i dobrze się skaluje.
- **Realizacje / portfolio** – sekcja „Portfolio w budowie” jest celowo pustym
  placeholderem (brak prawdziwych realizacji w danych). Po dodaniu projektów
  podmień kafelki `.portfolio-item` na zrzuty ekranu/linki.
- **Adres i godziny otwarcia** – nie podano, więc nie ma ich na stronie ani w
  JSON-LD. Jeśli się pojawią, dodaj `address` (PostalAddress) oraz
  `openingHoursSpecification` w bloku `ProfessionalService`.
- **Social media** – brak linków, więc pominięto `sameAs` w JSON-LD i ikony
  w stopce. Dodaj je, gdy będą dostępne.
- **Mapa** – użyto lekkiej, darmowej mapy OpenStreetMap (iframe) wyśrodkowanej
  na Lublińcu. Można ją zastąpić mapą Google Maps (również jako `<iframe>`).
- **Rok w stopce** – ustawiany automatycznie przez `script.js`.

## Dane firmy (źródło treści)

- **Nazwa:** SMWFstudio
- **Branża:** Tworzenie stron internetowych
- **Obszar:** Lubliniec i okolice
- **Telefon:** [607 421 763](tel:+48607421763)
- **E-mail:** [smwfstudio@gmail.com](mailto:smwfstudio@gmail.com)
- **Grupa docelowa:** małe, lokalne firmy
- **Domena docelowa:** smwfstudio.pl

## SEO i dostępność

- Jeden `H1`, poprawna hierarchia `H2`/`H3`, semantyczne sekcje.
- Meta title, description, Open Graph, Twitter Card, canonical.
- Dwa bloki danych strukturalnych JSON-LD: `ProfessionalService` (LocalBusiness)
  oraz `WebSite` z `publisher`.
- `alt` dla wszystkich obrazów, focus states, `skip-link`, obsługa
  `prefers-reduced-motion`, klikalny telefon (`tel:`) i e-mail (`mailto:`).
- Brak zewnętrznych bibliotek – szybkie ładowanie.
