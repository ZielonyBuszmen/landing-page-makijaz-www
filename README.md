# Lokalny podgląd Jekylla

Wszystkie podstrony korzystają z szablonów Jekylla pod dotychczasowymi adresami. Standardowy nagłówek i stopka są w `_includes/header.html` oraz `_includes/footer.html`. Brwi i Usta współdzielą swój wariant pod `_includes/service-*.html`. Pozycje menu standardowego znajdują się w `_data/navigation.yml`, a warianty Booksy i zapis godzin w `_data/booking.yml`.

Do kompilacji użyj Ruby 3.3 i Bundlera. W katalogu repozytorium uruchom:

```powershell
bundle install
$env:JEKYLL_ENV = 'production'
bundle exec jekyll build
```

Wynik znajdziesz w `_site/`. Do podglądu uruchom `bundle exec jekyll serve --host 127.0.0.1 --port $previewPort`, ustawiając `$previewPort` na pierwszy wolny port z zakresu 4180–4279. Otwórz stronę główną na wybranym porcie.

Szkice poradników można trzymać lokalnie w `_drafts/` i wyświetlać przez dodanie flagi `--drafts` do polecenia podglądu. GitHub Pages buduje witrynę z gałęzi `master` w standardowym trybie Jekylla.
