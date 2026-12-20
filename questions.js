const QUESTIONS = [
  {
    "term": "agent",
    "definition": "Rola pracowników pierwszej linii polegająca na obsłudze lub wspieraniu konsumentów. Często uzupełniana przez zautomatyzowanych agentów."
  },
  {
    "term": "agentowa AI",
    "definition": "Systemy AI zaprojektowane do działania w imieniu użytkowników poprzez autonomiczne wykonywanie predefiniowanych zadań w uzgodnionych granicach, pozostając jednocześnie pod nadzorem i zarządzaniem człowieka."
  },
  {
    "term": "agile",
    "definition": "Termin zbiorczy dla frameworków i technik, które wspólnie umożliwiają zespołom i poszczególnym osobom pracę opartą na współpracy, priorytetyzacji, iteracyjnym i przyrostowym dostarczaniu oraz pracy w określonych ramach czasowych. Istnieje kilka konkretnych metod (frameworków) zaliczanych do podejść zwinnych, takich jak Scrum, Lean czy Kanban."
  },
  {
    "term": "analiza wpływu na biznes (BIA)",
    "definition": "Kluczowe działanie w praktyce zarządzania ciągłością usług, które identyfikuje niezbędne funkcje biznesowe i zależności między nimi."
  },
  {
    "term": "antycypacja",
    "definition": "Etap doświadczenia poprzedzający dany epizod; pierwszy z trzech etapów, przez które doświadczenie jest interpretowane z biegiem czasu."
  },
  {
    "term": "architektura usług",
    "definition": "Widok wszystkich usług świadczonych przez organizację. Obejmuje interakcje między usługami oraz modele usług, które opisują strukturę i dynamikę każdej usługi."
  },
  {
    "term": "asymetria informacji",
    "definition": "Sytuacja, w której jedna strona relacji posiada więcej informacji niż druga."
  },
  {
    "term": "awaria",
    "definition": "Utrata zdolności do działania zgodnie ze specyfikacją lub do dostarczania wymaganego wyniku lub rezultatu."
  },
  {
    "term": "baza zarządzania konfiguracjami (CMDB)",
    "definition": "Baza danych używana do przechowywania zapisów konfiguracji podczas ich cyklu życia. Baza CMDB przechowuje również relacje między zapisami konfiguracji."
  },
  {
    "term": "bezpieczeństwo psychologiczne",
    "definition": "Warunki, w których ludzie mogą uczestniczyć bez obaw."
  },
  {
    "term": "bezpieczny dobrostan",
    "definition": "Potrzeba ochrony zdrowia psychicznego i fizycznego, często w kontekście zatrudnienia i często w napięciu z inną potrzebą — zrównoważonym wkładem."
  },
  {
    "term": "bezpośrednie przechwytywanie",
    "definition": "Sygnały rejestrowane w danym momencie, w obecności danej osoby."
  },
  {
    "term": "big data",
    "definition": "Wykorzystywanie bardzo dużych ilości ustrukturyzowanych i nieustrukturyzowanych danych z różnych źródeł w celu uzyskiwania nowych informacji."
  },
  {
    "term": "błąd",
    "definition": "Wada lub podatność, która może spowodować incydenty."
  },
  {
    "term": "cel (doświadczanie)",
    "definition": "Wysokopoziomowy, pożądany rezultat doświadczania; część łańcucha hipotez."
  },
  {
    "term": "centrum kosztów",
    "definition": "Jednostka biznesowa lub projekt, do których przypisano koszty."
  },
  {
    "term": "Change-Data-Capture (CDC)",
    "definition": "Metoda, która śledzi każdą zmianę w źródłowej bazie danych, dzięki czemu powiązane systemy mogą być synchronizowane niemal natychmiast. Umożliwia replikację danych w czasie rzeczywistym przy minimalnym wpływie na wydajność i gwarantuje, że każda zmiana jest przetwarzana tylko raz. Podejście to jest szeroko stosowane w analityce, komunikacji między mikrousługami oraz podczas migracji baz danych."
  },
  {
    "term": "chmura obliczeniowa",
    "definition": "Model umożliwiający dostęp sieciowy na żądanie do współużytkowanej puli konfigurowalnych zasobów obliczeniowych, które można szybko zapewnić, minimalizując przy tym nakłady na zarządzanie lub interakcje z dostawcą."
  },
  {
    "term": "ciągła integracja",
    "definition": "Zestaw technik i narzędzi, który umożliwia developerom częste scalanie zmian w kodzie w centralnym repozytorium, po czym następują automatyczne kompilacje oraz testy."
  },
  {
    "term": "ciągłe doskonalenie",
    "definition": "Powtarzalne działanie organizacyjne wykonywane na wszystkich poziomach organizacji w celu zapewnienia, że organizacja ciągle spełnia oczekiwania interesariuszy."
  },
  {
    "term": "ciągłe doskonalenie doświadczenia",
    "definition": "Iteracyjna pętla zauważania, interpretowania, stawiania hipotez i eksperymentowania w celu udoskonalenia doświadczenia."
  },
  {
    "term": "ciągłe dostarczanie",
    "definition": "Zestaw technik i narzędzi, który umożliwia wdrażanie aktualizacji oprogramowania do środowiska produkcyjnego w dowolnym momencie. Częste wdrożenia są możliwe, jednak decyzje o wdrożeniu podejmowane są indywidualnie dla każdego przypadku, zazwyczaj dlatego, że organizacje preferują wolniejsze tempo wdrożeń."
  },
  {
    "term": "ciągłe testowanie",
    "definition": "Podejście, w którym zautomatyzowane testy są wykonywane na każdym etapie potoku wdrożeniowego, aby zapewnić, że zmiany spełniają wymagania jakościowe, wydajnościowe i biznesowe. Zmniejsza ryzyko, poprawia niezawodność usług oraz wspiera praktyki ciągłej integracji i dostarczania."
  },
  {
    "term": "ciągłe wdrażanie",
    "definition": "Zestaw technik i narzędzi, który umożliwia automatyczne wdrażanie do środowiska produkcyjnego każdej zmiany, która pomyślnie przejdzie testy automatyczne, bez dodatkowej autoryzacji. Ciągłe wdrażanie opiera się na ciągłym dostarczaniu."
  },
  {
    "term": "codzienne nawyki związane z doświadczeniem",
    "definition": "Lekkie, dostosowane do ról sposoby pracy, które poprawiają doświadczenie poprzez małe, powtarzalne działania."
  },
  {
    "term": "complexity thinking (myślenie w kategoriach złożoności)",
    "definition": "Podejście do analizy i podejmowania decyzji oparte na rozpoznaniu i zrozumieniu różnych poziomów złożoności, nieodłącznie związanych z systemami oraz kontekstem, w którym one działają."
  },
  {
    "term": "Cyfrowe Doświadczenie Pracownika (Digital Employee Experience - DEX)",
    "definition": "Cyfrowy wymiar doświadczenia pracownika."
  },
  {
    "term": "cykl życia",
    "definition": "Pełen zestaw etapów, przekazań i powiązanych statusów w życiu usługi, produktu, praktyki lub innego elementu."
  },
  {
    "term": "czas cyklu",
    "definition": "Czas potrzebny na ukończenie jednego konkretnego kroku strumienia wartości."
  },
  {
    "term": "Czas do Uzyskania Pewności (Time to Reassurance - TtR)",
    "definition": "Czas od niepewności do momentu, w którym osoba wie, co się stało i co wydarzy się dalej."
  },
  {
    "term": "czas oczekiwania",
    "definition": "Czas oczekiwania między krokami strumienia wartości."
  },
  {
    "term": "czas realizacji",
    "definition": "Całkowity czas od rozpoczęcia przepływu prac w strumieniu wartości do dostarczenia zamierzonych wyników."
  },
  {
    "term": "Cztery wymiary zarządzania produktami i usługami ITIL",
    "definition": "Cztery perspektywy, które są krytyczne dla skutecznego i sprawnego umożliwiania tworzenia wartości w postaci produktów i usług dla klientów oraz innych interesariuszy."
  },
  {
    "term": "Czynnik",
    "definition": "Coś, co wpływa na strategię, cele lub wymagania."
  },
  {
    "term": "czynniki kształtujące doświadczenie",
    "definition": "Pięć powtarzających się wzorców, które niezawodnie wpływają na rezultaty doświadczeń: przejrzystość, uczestnictwo, jasność uwzględniająca emocje, pętle informacji zwrotnej oraz opieka jako strategia. Te czynniki działają jak dźwignie, które można zastosować na wszystkich etapach cyklu życia i podróży."
  },
  {
    "term": "dane pierwotne",
    "definition": "Surowe dowody, takie jak logi lub transkrypcje, przechowywane jako ścieżka audytu."
  },
  {
    "term": "dane trzeciorzędne",
    "definition": "Interpretacyjne wnioski przejrzyście powiązane z materiałem źródłowym."
  },
  {
    "term": "dane wtórne",
    "definition": "Zagregowane miary z jawnymi definicjami (np. KPI)."
  },
  {
    "term": "dashboard",
    "definition": "Graficzna prezentacja danych w czasie rzeczywistym."
  },
  {
    "term": "dbałość o doświadczenie",
    "definition": "Sposób zorganizowania odpowiedzialności za kształtowanie doświadczeń."
  },
  {
    "term": "deklaracja bezpieczeństwa informacji zwrotnej",
    "definition": "Krótkie, opublikowane oświadczenie, że można bezpiecznie zabrać głos."
  },
  {
    "term": "design thinking",
    "definition": "Praktyczne i skoncentrowane na człowieku podejście stosowane przez projektantów produktów i usług do rozwiązywania złożonych problemów oraz znajdowania praktycznych i kreatywnych rozwiązań, które spełniają potrzeby organizacji i jej klientów."
  },
  {
    "term": "DevOps",
    "definition": "Ruch kulturowy i zawodowy, który kładzie nacisk na komunikację, współpracę oraz integrację pomiędzy programistami a specjalistami eksploatacji IT, przy jednoczesnej automatyzacji procesu dostarczania oprogramowania oraz zmian w infrastrukturze. Jego celem jest stworzenie kultury i środowiska, w którym tworzenie, testowanie oraz wdrażanie oprogramowania może odbywać się szybko, często i w bardziej niezawodny sposób."
  },
  {
    "term": "dług techniczny",
    "definition": "Ukryty koszt dodatkowych poprawek wynikający z wyboru łatwego rozwiązania teraz, zamiast lepszego podejścia, które wymagałoby więcej czasu."
  },
  {
    "term": "dobra",
    "definition": "Zasoby materialne, które są przenoszone lub dostępne do przeniesienia od dostawcy usług do konsumenta usług wraz z własnością oraz powiązanymi prawami i obowiązkami."
  },
  {
    "term": "Docelowy Czas Odzyskiwania (Recovery Time Objective - RTO)",
    "definition": "Maksymalny dopuszczalny okres po zakłóceniu usługi, który może upłynąć, zanim brak funkcjonalności biznesowej poważnie wpłynie na organizację."
  },
  {
    "term": "Docelowy Punkt Odzyskiwania (Recovery Point Objective, RPO)",
    "definition": "Punkt, do którego informacje wykorzystywane przez działanie muszą zostać przywrócone, aby umożliwić jego wznowienie."
  },
  {
    "term": "dojrzałość",
    "definition": "Miara niezawodności, sprawności i skuteczności organizacji, praktyki lub procesu."
  },
  {
    "term": "dojrzałość AI",
    "definition": "Stopień, w jakim organizacja jest w stanie skutecznie, odpowiedzialnie oraz konsekwentnie wykorzystywać możliwości sztucznej inteligencji do wspierania swoich celów, w tym nadzoru, jakości danych, umiejętności, procesów oraz kwestii etycznych."
  },
  {
    "term": "domena osobista",
    "definition": "Reakcje emocjonalne, poznawcze i fizyczne, a także domeny funkcjonalne, relacyjne i kontekstowe."
  },
  {
    "term": "domeny funkcjonalne",
    "definition": "Wykorzystanie i zastosowanie produktów i usług, obok domen osobistych, relacyjnych i kontekstowych."
  },
  {
    "term": "domeny kontekstowe",
    "definition": "Wpływy otoczenia oddziałujące na doświadczenie, obok domen osobistych, funkcjonalnych i relacyjnych."
  },
  {
    "term": "domeny relacyjne",
    "definition": "Interakcje z dostawcą, które umożliwiają/wspierają, wraz z domenami funkcjonalnymi, osobistymi i kontekstowymi."
  },
  {
    "term": "dostawca (dla konsumenta)",
    "definition": "Organizacja, która dostarcza konsumentowi określoną jednostkę wartości na uzgodnionych warunkach, w zamian za jednostkę wartości wzajemnej."
  },
  {
    "term": "dostawca (dla organizacji)",
    "definition": "Organizacja odpowiedzialna za dostarczanie dóbr oraz świadczenie usług wykorzystywanych przez inną organizację."
  },
  {
    "term": "dostawca produktu",
    "definition": "Organizacja odpowiedzialna za tworzenie i ciągłe doskonalenie produktów cyfrowych oraz powiązanych ofert usług."
  },
  {
    "term": "dostawca usług",
    "definition": "Organizacja odpowiedzialna za świadczenie i wsparcie usług."
  },
  {
    "term": "Dostawca Usług Zarządzanych (MSP - Managed Service Provider)",
    "definition": "Organizacja, która zdalnie zarządza produktami i usługami cyfrowymi klienta. Dostawcy usług zarządzanych (MSP) często świadczą usługi zarządzania produktami i usługami cyfrowymi w modelu „as-a-service”, biorąc odpowiedzialność za wybrane etapy cyklu życia."
  },
  {
    "term": "dostępność",
    "definition": "Zdolność usługi IT lub innego elementu konfiguracji do pełnienia swojej uzgodnionej funkcji, gdy jest to wymagane."
  },
  {
    "term": "doświadczenia klienta (CX)",
    "definition": "Suma funkcjonalnych i emocjonalnych interakcji z usługą i dostawcą usług z punktu widzenia klienta usługi."
  },
  {
    "term": "Doświadczenia użytkownika",
    "definition": "Jak osoba czuje się, myśli i reaguje fizycznie na daną sytuację."
  },
  {
    "term": "doświadczenia użytkownika (UX)",
    "definition": "Suma funkcjonalnych i emocjonalnych interakcji z usługą i dostawcą usług z punktu widzenia użytkownika usługi."
  },
  {
    "term": "doświadczenie cyfrowe",
    "definition": "To, jak osoba się czuje, myśli i reaguje fizycznie na interakcje z produktami i usługami cyfrowymi, a także jej reakcje na współtworzącą organizację i na rezultaty tych interakcji. Reakcje te są kształtowane przez to, jak dana osoba przewiduje, postrzega i ocenia te interakcje i ich rezultaty w kontekście relacji dostawca-konsument, a także przez jej stan emocjonalny, poznawczy i fizyczny, zarówno przeszły, jak i obecny."
  },
  {
    "term": "doświadczenie relacyjne",
    "definition": "Wymiar relacyjny doświadczenia (sygnały kompetencji, troski, uczciwości obok funkcji)."
  },
  {
    "term": "doświadczenie z usługą (service experience)",
    "definition": "Suma funkcjonalnych i emocjonalnych interakcji z usługą i jej dostawcą, z punktu widzenia interesariusza."
  },
  {
    "term": "działania łańcucha wartości",
    "definition": "Działania realizowane przez organizacje w celu zarządzania cyfrowymi produktami i usługami w całym ich cyklu życia. Każde z tych działań jest umożliwiane i wspierane przez kilka praktyk zarządzania."
  },
  {
    "term": "działanie",
    "definition": "Działanie wszelkiego rodzaju podejmowane w ramach inicjatywy; obejmuje to prace koncepcyjne, eksploracyjne, większe i mniejsze zmiany itd. Zasadniczo odnosi się to do każdego zadania, które należy wykonać."
  },
  {
    "term": "działanie usługowe",
    "definition": "Działanie wykonywane przez dostawcę usługi lub wspólnie przez dostawcę i konsumenta usługi."
  },
  {
    "term": "eksperymentowanie",
    "definition": "Czwarty tryb doskonalenia, odpowiedni dla złożonych systemów ludzkich; po zauważaniu, interpretowaniu i stawianiu hipotez."
  },
  {
    "term": "eksploatacja",
    "definition": "Rutynowe wykonywanie i zarządzanie działaniami, produktami, usługami lub innymi elementami konfiguracji."
  },
  {
    "term": "Ekstrakcja-Ładowanie-Transformacja (Extract-Load-Transform ELT)",
    "definition": "Podejście do przenoszenia danych ze źródeł operacyjnych do postaci odpowiedniej do analizy. Ekstrakcja: pobieranie danych ze źródła. Ładowanie: natychmiastowe przechowywanie surowych danych w systemie docelowym (często nowoczesne jezioro danych (data lake) w chmurze lub hurtownia danych z masowym przetwarzaniem równoległym). Transformacja: wykonanie transformacji w środowisku docelowym, wykorzystując jego moc obliczeniową (np. transformacje oparte na SQL lub wbudowane funkcje hurtowni danych)."
  },
  {
    "term": "Ekstrakcja-Transformacja-Ładowanie (Extract-Transform-Load ETL)",
    "definition": "Podejście do przenoszenia danych ze źródeł operacyjnych do postaci odpowiedniej do analizy. Ekstrakcja: pobieranie surowych danych z systemów źródłowych (baz danych, API, plików itp.). Transformacja: czyszczenie, wzbogacanie, agregowanie lub inne przekształcanie danych, tak aby pasowały do docelowego schematu i zasad biznesowych. Ten krok często obejmuje walidację, deduplikację, konwersję typów i obliczenia. Ładowanie: zapis przekształconych danych do systemu docelowego, zazwyczaj hurtowni danych lub platformy analitycznej. Wybór między ELT a ETL zależy od architektury, wymagań dotyczących wydajności i możliwości platformy przechowywania danych."
  },
  {
    "term": "element konfiguracji (CI)",
    "definition": "Dowolny produkt, usługa lub komponent objęty zakresem praktyki zarządzania konfiguracją. Elementy konfiguracji zazwyczaj obejmują sprzęt, oprogramowanie, sieci, budynki, dostawców, produkty, usługi oraz dokumentację."
  },
  {
    "term": "elementy zewnętrzne",
    "definition": "Organizacje, produkty i usługi cyfrowe, rezultaty."
  },
  {
    "term": "epizod",
    "definition": "Celowy zestaw interakcji rozpoczynający się wyzwalaczem i kończący rezultatem lub przekazaniem dalej, często obserwowany w połączeniu ze stanami ludzi oraz ich otoczenia."
  },
  {
    "term": "eskalacja",
    "definition": "Działanie polegające na zwiększeniu świadomości poprzez przekazanie informacji lub przekazanie własności elementu pracy."
  },
  {
    "term": "etap",
    "definition": "Sekwencja kroków podejmowanych w ramach realizacji transformacji, aby przejść z jednego etapu do drugiego. Ruch między etapami jest dwukierunkowy, aby umożliwić korekty na podstawie informacji zwrotnej. Jednakże w kontekście jednej inicjatywy zaczyna się ona „od lewej” i ostatecznie musi dotrzeć „do prawej”. Istnieje 12 etapów: „obserwuj”, które są ciągłe i wykraczają poza indywidualną transformację. „Zastanów się”, który również jest ciągły, ale specyficzny dla transformacji. Pozostałe etapy to: „zainicjuj”, „orkiestruj”, „zorientuj się”, „zdecyduj”, „wyjaśnij”, „przygotuj”, „dostarczaj”, „ewaluuj”, „dostosuj” i „syntetyzuj”."
  },
  {
    "term": "etapy interpretacyjne",
    "definition": "Antycypacja, percepcja, ewaluacja."
  },
  {
    "term": "ewaluacja",
    "definition": "Etap doświadczenia po epizodzie; etap doświadczenia w trakcie epizodu; trzeci z trzech etapów, przez które doświadczenie jest interpretowane z biegiem czasu."
  },
  {
    "term": "framework przechwytywania sygnałów doświadczeń",
    "definition": "Sposób pokazywania, skąd pochodzą sygnały, jak je przechwytywać i jakie są typowe luki."
  },
  {
    "term": "funkcja sterowana zdarzeniami",
    "definition": "Niewielki, samodzielny fragment kodu, który jest automatycznie wywoływany w odpowiedzi na określone zdarzenie, zamiast działać w sposób ciągły lub być bezpośrednio wywoływany przez klienta. Umożliwiają one tworzenie reaktywnych architektur, takich jak potoki mikrousług, przetwarzanie danych w czasie rzeczywistym oraz zaplecza API, które natychmiast reagują na działania użytkowników, jednocześnie utrzymując niskie narzuty i koszty operacyjne."
  },
  {
    "term": "Generatywna sztuczna inteligencja (GenAI)",
    "definition": "Systemy AI, które potrafią tworzyć nowe treści, takie jak tekst, obrazy, kod lub inne dane wyjściowe, na podstawie wzorców nauczonych z istniejących danych."
  },
  {
    "term": "główny strumień wartości",
    "definition": "Strumień wartości, który umożliwia dostarczanie wartości konsumentom w formie zamierzonej przez model operacyjny organizacji."
  },
  {
    "term": "Gwarancja",
    "definition": "Zapewnienie, że produkt lub usługa spełni uzgodnione wymagania. Gwarancję można podsumować jako „to, jak działa usługa” i wykorzystać do określenia, czy usługa jest „zdatna do użycia”. Gwarancja często odnosi się do poziomów świadczenia usług dostosowanych do potrzeb korzystających z usług. Może być określona jako formalna umowa lub może wynikać z przekazu marketingowego lub wizerunku marki. Gwarancja zazwyczaj obejmuje takie obszary jak dostępność usługi, jej potencjał wykonawczy, poziomy bezpieczeństwa oraz ciągłość. Usługę można uznać za zapewnioną w stopniu akceptowalnym lub „zagwarantowaną”, gdy są spełnione wszystkie określone i uzgodnione warunki."
  },
  {
    "term": "harmonogram zmian",
    "definition": "Kalendarz przedstawiający zaplanowane oraz historyczne zmiany."
  },
  {
    "term": "incydent",
    "definition": "Nieplanowana przerwa w usłudze lub obniżenie jakości usługi."
  },
  {
    "term": "informacja zwrotna",
    "definition": "Informacja o reakcjach i opiniach interesariuszy, która jest wykorzystywana jako podstawa do doskonalenia."
  },
  {
    "term": "informacje i technologie",
    "definition": "Jeden z czterech wymiarów zarządzania produktami i usługami. Dotyczy danych, informacji oraz technologii wykorzystywanych w produktach i usługach cyfrowych, jak również tych używanych w ramach systemów zarządzania produktami i usługami organizacji."
  },
  {
    "term": "infrastruktura informatyczna (infrastruktura IT)",
    "definition": "Całość sprzętu, oprogramowania, sieci oraz obiektów infrastruktury technicznej, które są wymagane do tworzenia, rozwoju, testowania, dostarczania, monitorowania, zarządzania i wspierania usług IT."
  },
  {
    "term": "infrastruktura jako kod (Infrastructure as Code - IaC)",
    "definition": "Infrastruktura (serwery, sieci, pamięć masowa itp.) jest udostępniana i zarządzana za pomocą plików konfiguracyjnych lub skryptów odczytywalnych maszynowo, a nie ręcznej konfiguracji."
  },
  {
    "term": "inicjatywa",
    "definition": "Pojedynczy wynik z kroku „zakres\". Podzbiór transformacji, którą organizacja zdecydowała się przeprowadzić przez kroki warstwy wykonania w sposób pakietowy. W większości sytuacji realizowanych jest kilka lub wiele inicjatyw równolegle. Inicjatywa może być ograniczona do jednego pożądanego rezultatu lub może podążać za strukturą organizacyjną (na przykład, realizując określony zestaw działań w dziale)."
  },
  {
    "term": "innowacja",
    "definition": "Przyjęcie nowej technologii lub sposobu pracy, które doprowadziło do znaczącej poprawy organizacji, produktu lub usługi."
  },
  {
    "term": "instrukcja pracy",
    "definition": "Szczegółowy opis działania, które należy wykonać."
  },
  {
    "term": "integralność",
    "definition": "Postrzeganie danej strony jako przestrzegającej zasad, które druga strona uznaje za akceptowalne. Razem ze zdolnością i życzliwością stanowi główny element postrzeganej wiarygodności."
  },
  {
    "term": "integralność (systemu)",
    "definition": "Cel związany z bezpieczeństwem, który zapewnia, że informacje są modyfikowane wyłącznie przez upoważnione osoby i działania."
  },
  {
    "term": "inteligentne nieposłuszeństwo",
    "definition": "Zdyscyplinowane, transparentne odchylenie od ustalonego schematu postępowania w sytuacji, gdy jego ścisłe przestrzeganie pogorszyłoby doświadczenie."
  },
  {
    "term": "interakcja funkcjonalna",
    "definition": "Interakcja skoncentrowana na głównej pracy dotyczącej definiowania, dostarczania lub wspierania produktów lub usług cyfrowych, takiej jak zbieranie wymagań, realizacja techniczna lub rozwiązywanie incydentów."
  },
  {
    "term": "interakcja relacyjna",
    "definition": "Interakcja skupiona na relacji między dostawcą a konsumentem, taka jak dyskusje kontraktowe, spotkania poświęcone nadzorowi lub wprowadzenia organizacyjne. Wpływają one na warunki, w jakich interpretowane są interakcje funkcjonalne."
  },
  {
    "term": "interesariusz",
    "definition": "Osoba lub organizacja mająca interes w organizacji, produkcie, usłudze, praktyce lub innym elemencie bądź w nie zaangażowana."
  },
  {
    "term": "Internet Rzeczy (IoT)",
    "definition": "Sieć fizycznych urządzeń wyposażonych w czujniki, oprogramowanie i inne technologie, które umożliwiają im łączenie się i wymianę danych z innymi urządzeniami i systemami przez internet lub inne sieci komunikacyjne."
  },
  {
    "term": "interoperacyjność",
    "definition": "Zdolność systemów komputerowych lub oprogramowania od różnych dostawców do współdziałania, wymiany i wykorzystywania informacji."
  },
  {
    "term": "interpretowanie",
    "definition": "Drugi tryb doskonalenia, odpowiedni dla złożonych systemów ludzkich; po zauważaniu, a przed stawianiem hipotez i eksperymentowaniem."
  },
  {
    "term": "ITIL",
    "definition": "Framework i zbiór najlepszych praktyk w zakresie zarządzania produktami i usługami cyfrowymi."
  },
  {
    "term": "jakość usług",
    "definition": "Suma cech usługi, które są istotne dla jej zdolności do zaspokojenia określonych i domniemanych potrzeb."
  },
  {
    "term": "jasność uwzględniająca emocje",
    "definition": "Komunikuj się z wyczuciem stanów emocjonalnych."
  },
  {
    "term": "kalibracja oczekiwań",
    "definition": "Celowe ustalanie lub ponowne ustalanie oczekiwań tak, aby odpowiadały rzeczywistości."
  },
  {
    "term": "Kanban",
    "definition": "Metoda wizualizacji pracy, identyfikowania potencjalnych blokad i konfliktów zasobów, oraz zarządzania pracą w toku."
  },
  {
    "term": "katalog usług",
    "definition": "Ustrukturyzowany zbiór informacji o wszystkich usługach i ofertach usługowych dostawcy usług, przeznaczony dla określonej grupy docelowej."
  },
  {
    "term": "katalog wniosków",
    "definition": "Widok katalogu usług zawierający szczegóły dotyczące wniosków o istniejące i nowe usługi, który jest udostępniany użytkownikowi."
  },
  {
    "term": "katastrofa",
    "definition": "Nagłe, nieplanowane zdarzenie, które powoduje ogromne szkody lub poważne straty dla organizacji. W wyniku katastrofy organizacja nie jest w stanie pełnić krytycznych funkcji biznesowych przez z góry określony minimalny okres."
  },
  {
    "term": "Klarowność Obietnicy (Promise Clarity - PC)",
    "definition": "Informacja, czy obietnica jest czytelna w momencie użycia (czego oczekiwać, kiedy, od kogo)."
  },
  {
    "term": "klient",
    "definition": "Rola definiująca wymagania dotyczące produktów oraz usług i odpowiedzialna za rezultaty konsumpcji usługi."
  },
  {
    "term": "klient wewnętrzny",
    "definition": "Klient, który pracuje w tej samej organizacji co dostawca usług."
  },
  {
    "term": "klient zewnętrzny",
    "definition": "Klient, który pracuje w innej organizacji niż dostawca usług."
  },
  {
    "term": "Kluczowy wskaźnik wydajności (KPI)",
    "definition": "Ważna metryka używana do oceny powodzenia w osiąganiu celu."
  },
  {
    "term": "konfiguracja",
    "definition": "Układ elementów konfiguracji (CI) lub innych zasobów, które pracują razem w celu dostarczenia produktu lub usługi. Może być również używana do opisu ustawień parametrów jednego lub większej liczby elementów konfiguracji."
  },
  {
    "term": "konsument",
    "definition": "Organizacja, która uzyskuje i wykorzystuje określoną jednostkę wartości od dostawcy na uzgodnionych warunkach, w zamian za jednostkę wartości wzajemnej."
  },
  {
    "term": "konsument usługi",
    "definition": "Organizacja odpowiedzialna za pozyskiwanie i korzystanie z usług."
  },
  {
    "term": "konsumpcja usług",
    "definition": "Działania wykonywane przez organizację w celu konsumpcji usług. Obejmują zarządzanie zasobami konsumenta niezbędnymi do korzystania z usługi, działania usługowe wykonywane przez użytkowników oraz odbiór (pozyskiwanie) dóbr, jeśli jest to wymagane."
  },
  {
    "term": "kontrola",
    "definition": "Środek zarządzania ryzykiem, zapewniający osiągnięcie celu biznesowego lub przestrzeganie procesu."
  },
  {
    "term": "kontrola błędów",
    "definition": "Działania zarządzania problemami wykorzystywane do zarządzania znanymi błędami."
  },
  {
    "term": "koszt",
    "definition": "Suma pieniędzy wydana na określone działanie, zasób, produkt lub usługę."
  },
  {
    "term": "krok",
    "definition": "Integralna część przepływu transformacji, składająca się z działań specyficznych dla kontekstu, wymaganych do osiągnięcia rezultatu danego kroku. Istnieją 24 kroki we wszystkich wzorcach: połącz, przewiduj, stan odniesienia, zdefiniuj, mapuj, ustrukturyzuj, priorytetyzuj, określ zakres, interpretuj, kalibruj, oceniaj, wybierz, kwalifikuj, planuj, wykonuj, badaj, działaj, wyznacz granice, projektuj, uruchom, zbadaj, wyciągnij wnioski, stabilizuj i zintegruj."
  },
  {
    "term": "krok 0",
    "definition": "Krok, który może aktywować doskonalenie doświadczenia. Może działać w sposób ciągły w ramach codziennej pracy lub jako ukierunkowane przeszukiwanie w celu znalezienia szans."
  },
  {
    "term": "krok podróży",
    "definition": "Odrębny epizod w trakcie podróży usługi."
  },
  {
    "term": "kryteria akceptacji",
    "definition": "Lista minimalnych wymagań, które usługa lub komponent usługi muszą spełnić, aby uzyskać akceptację kluczowych interesariuszy."
  },
  {
    "term": "Krytyczny czynnik sukcesu (CSF)",
    "definition": "Warunek wstępny niezbędny do osiągnięcia zamierzonych rezultatów."
  },
  {
    "term": "kultura",
    "definition": "Zbiór wartości wspólnych dla grupy ludzi, wyrażanych poprzez ich zachowania oraz wspólne idee, przekonania oraz praktyki."
  },
  {
    "term": "kultura bezpieczeństwa",
    "definition": "Kultura organizacyjna, w której ludzie czują się swobodnie, będąc sobą i wyrażając siebie."
  },
  {
    "term": "łańcuch hipotez",
    "definition": "Wyraźne, weryfikowalne powiązanie, które łączy stan bieżący z pożądanym celem poprzez wybrane Krytyczne Czynniki Sukcesu (CSF), ich operacyjne Kluczowe Wskaźniki Wydajności (KPI) oraz docelowe vs. rzeczywiste wartości; porównanie to ujawnia lukę i napędza uczenie się oraz działanie."
  },
  {
    "term": "łańcuch wartości",
    "definition": "Pełen zestaw działań umożliwiających tworzenie wartości poprzez dostarczanie produktu lub usługi."
  },
  {
    "term": "Lean",
    "definition": "Podejście, które koncentruje się na poprawie przepływu pracy poprzez maksymalizację wartości osiąganej dzięki eliminacji strat."
  },
  {
    "term": "linia widoczności",
    "definition": "Punkt, poza którym czynności usługowe nie są widoczne dla drugiego podmiotu."
  },
  {
    "term": "live",
    "definition": "Odnosi się do usługi lub innego elementu konfiguracji działającego w środowisku \"live\" (np. produkcyjnym, staging)."
  },
  {
    "term": "luka (w wydajności)",
    "definition": "Różnica między wydajnością rzeczywistą a docelową, która ukierunkowuje działanie."
  },
  {
    "term": "mapa podróży",
    "definition": "Reprezentacja wszystkich możliwych kroków i ścieżek, które może przejść rola konsumenta podczas interakcji z dostawcą. Jest to abstrakcyjny, uogólniony obraz doświadczenia."
  },
  {
    "term": "menedżer ds. relacji z biznesem (BRM)",
    "definition": "Rola odpowiedzialna za utrzymywanie dobrych relacji z jednym lub większą liczbą klientów."
  },
  {
    "term": "metoda kaskadowa (waterfall)",
    "definition": "Podejście do rozwoju, które jest liniowe i sekwencyjne, z wyraźnymi celami dla każdej fazy rozwoju."
  },
  {
    "term": "miara",
    "definition": "Pomiary lub obliczenia monitorowane albo raportowane w celu zarządzania i doskonalenia."
  },
  {
    "term": "Minimum Viable Product (MVP)",
    "definition": "Produkt o minimalnym zestawie funkcji, wystarczającym do zaspokojenia potrzeb wczesnych klientów oraz do zebrania informacji zwrotnej na potrzeby dalszego rozwoju produktu."
  },
  {
    "term": "misja",
    "definition": "Krótki, lecz wyczerpujący opis przeznaczenia i intencji organizacji."
  },
  {
    "term": "mocodawca",
    "definition": "Rola odpowiedzialna za uzgadnianie produktów i usług cyfrowych z klientami oraz reprezentowanie dostawcy w realizacji zobowiązań wobec klientów."
  },
  {
    "term": "model",
    "definition": "Odwzorowanie systemów, praktyk, procesów, usług lub innego elementu, wykorzystywane do zrozumienia i przewidywania ich zachowania oraz relacji."
  },
  {
    "term": "Model Biznesowy",
    "definition": "Koncepcyjne i/lub wizualne przedstawienie tego, w jaki sposób organizacja jest lub powinna być skonfigurowana, aby tworzyć wartość dla klientów w oparciu o jej strategię."
  },
  {
    "term": "Model Ciągłego Doskonalenia ITIL (ITIL CIM)",
    "definition": "Model, który zapewnia organizacjom ustrukturyzowane podejście do planowania i wdrażania udoskonaleń."
  },
  {
    "term": "Model Doświadczenia ITIL",
    "definition": "Konstrukt wyjaśniający, jak powstaje i ewoluuje doświadczenie. Składa się z trzech wzajemnie oddziałujących warstw: elementów zewnętrznych, etapów interpretacyjnych i stanów wewnętrznych."
  },
  {
    "term": "model operacyjny",
    "definition": "Koncepcyjna i/lub wizualna reprezentacja sposobu, w jaki organizacja współtworzy wartość ze swoimi klientami i innymi interesariuszami oraz sposobu, w jaki sama funkcjonuje."
  },
  {
    "term": "model zmiany",
    "definition": "Powtarzalne podejście do zarządzania określonym rodzajem zmiany."
  },
  {
    "term": "modelowanie",
    "definition": "Działanie polegające na tworzeniu, utrzymywaniu i wykorzystywaniu modeli."
  },
  {
    "term": "monitorowanie",
    "definition": "Powtarzana obserwacja systemów, praktyk, procesów, usług lub innego elementu w celu wykrywania zdarzeń oraz zapewnienia, że ich obecny status jest znany."
  },
  {
    "term": "myślenie naukowe",
    "definition": "Zdyscyplinowana praktyka przekształcania pytań w testowalne hipotezy, konfrontowania ich z dowodami oraz proporcjonalnego, otwartego, sceptycznego i odtwarzalnego aktualizowania przekonań."
  },
  {
    "term": "myślenie systemowe (systems thinking)",
    "definition": "Całościowe podejście do analizy koncentrujące się na działaniu elementów składowych systemu, ich wzajemnych powiązaniach i interakcjach w czasie oraz w kontekście innych systemów."
  },
  {
    "term": "nadzór",
    "definition": "System, za pomocą którego organizacja jest kierowana i kontrolowana."
  },
  {
    "term": "nadzór danych",
    "definition": "System zasad, polityk, standardów, procesów oraz mechanizmów kontroli wdrażanych przez organizacje w celu skutecznego zarządzania aktywami danych."
  },
  {
    "term": "nadzór sztucznej inteligencji",
    "definition": "System, za pomocą którego organizacja kieruje, kontroluje oraz monitoruje wykorzystanie sztucznej inteligencji, aby zapewnić, że cyfrowe produkty i usługi wykorzystujące AI tworzą wartość, pozostając jednocześnie etyczne, bezpieczne, zgodne z przepisami oraz spójne z celami organizacji."
  },
  {
    "term": "nadzór technologii cyfrowej",
    "definition": "System oparty na ludziach, za pomocą którego nadzorowane jest obecne i przyszłe wykorzystanie technologii cyfrowej. System obejmuje kierowanie, nadzór i rozliczalność."
  },
  {
    "term": "najlepsza praktyka",
    "definition": "Sposób pracy, którego skuteczność została potwierdzona przez wiele organizacji."
  },
  {
    "term": "naliczanie opłat",
    "definition": "Działanie, które przypisuje cenę za usługi."
  },
  {
    "term": "napięcie między dostawcą a konsumentem",
    "definition": "Napięcie, które powstaje między dostawcami a konsumentami, w szczególności między klientami a mocodawcami, gdzie niedopasowane oczekiwania mogą prowadzić do tarć między użytkownikami a agentami."
  },
  {
    "term": "napięcie po stronie dostawcy",
    "definition": "Napięcie, które powstaje w organizacji dostawcy podczas składania i dotrzymywania obietnic ponad podziałami: agenci i osoby umożliwiające muszą wywiązywać się ze zobowiązań, których nie podjęli, mocodawcy równoważą konkurencyjne obietnice z realistycznymi możliwościami, a sponsorzy starają się zachować spójność."
  },
  {
    "term": "napięcie po stronie konsumenta",
    "definition": "Napięcie, które powstaje w organizacji konsumenta, ponieważ użytkownicy, klienci i sponsorzy działają na różnych poziomach abstrakcji: użytkownicy mierzą się z codziennymi utrudnieniami, klienci żonglują sprzecznymi wymaganiami, aby osiągnąć rezultaty, a sponsorzy podejmują decyzje strategiczne dotyczące finansowania i kierunku przy ograniczonym wglądzie we wdrożenie."
  },
  {
    "term": "niezawodność",
    "definition": "Zdolność produktu, usługi lub innego elementu konfiguracji do realizowania swojej zamierzonej funkcji przez określony czas lub liczbę cykli."
  },
  {
    "term": "norma",
    "definition": "Dokument ustanowiony w drodze konsensusu i zatwierdzony przez uznany organ, przeznaczony do powszechnego i wielokrotnego stosowania, określający obowiązkowe wymagania, wytyczne lub charakterystyki odnoszące się do jego przedmiotu."
  },
  {
    "term": "obejście",
    "definition": "Sposób zmniejszenia lub wyeliminowania wpływu incydentu czy problemu, dla którego pełne rozwiązanie nie jest jeszcze dostępne. Niektóre obejścia zmniejszają prawdopodobieństwo wystąpienia incydentów."
  },
  {
    "term": "obserwowalność",
    "definition": "Zdolność do zrozumienia wewnętrznego stanu skomplikowanego systemu poprzez analizę jego zewnętrznych wyników, takich jak miary, logi i ślady."
  },
  {
    "term": "ocena ryzyka",
    "definition": "Działanie mające na celu identyfikację, analizę i ocenę ryzyka."
  },
  {
    "term": "oczekiwania",
    "definition": "Wcześniejsze przekonania, które kształtują interpretację doświadczeń."
  },
  {
    "term": "oczekiwania cyfrowe",
    "definition": "Oczekiwania kształtowane przez nagromadzone doświadczenia z życia cyfrowego."
  },
  {
    "term": "odczucia fizyczne",
    "definition": "Reakcje fizyczne, takie jak napięcie, ulga czy zmęczenie, obok stanów emocjonalnych i poznawczych człowieka."
  },
  {
    "term": "odporność organizacyjna",
    "definition": "Zdolność organizacji do przewidywania, przygotowania się, reagowania oraz dostosowywania się do nieplanowanych wpływów zewnętrznych."
  },
  {
    "term": "odzyskiwanie",
    "definition": "Działanie polegające na przywróceniu elementu konfiguracji do normalnego funkcjonowania po awarii."
  },
  {
    "term": "oferta usług",
    "definition": "Formalny opis jednej lub wielu usług zaprojektowanych w celu zaspokojenia potrzeb docelowej grupy konsumentów. Oferta usług może obejmować dobra, dostęp do zasobów oraz działania usługowe."
  },
  {
    "term": "opieka jako strategia",
    "definition": "Wybór, który celowo priorytetyzuje opiekę jako wyróżniającą propozycję wartości."
  },
  {
    "term": "organizacja",
    "definition": "Osoba lub grupa osób, które aby osiągnąć swoje cele, pełnią funkcje, na które składają się obowiązki, uprawnienia i relacje."
  },
  {
    "term": "organizacje i ludzie",
    "definition": "Jeden z czterech wymiarów zarządzania produktami i usługami. Zapewnia, że sposób, w jaki organizacja jest ustrukturyzowana i zarządzana, a także jej role, odpowiedzialności oraz systemy uprawnień i komunikacji, są jasno określone oraz wspierają jej ogólną strategię i model operacyjny."
  },
  {
    "term": "osoba umożliwiająca",
    "definition": "Osoby, które nie wchodzą w bezpośrednie interakcje z konsumentami, ale których praca umożliwia świadczenie usług."
  },
  {
    "term": "outsourcing",
    "definition": "Proces, dzięki któremu zewnętrzni dostawcy zapewniają produkty i usługi, które wcześniej były dostarczane wewnętrznie."
  },
  {
    "term": "partnerstwo",
    "definition": "Relacja między dwiema organizacjami, która obejmuje ścisłą współpracę dla osiągnięcia wspólnych celów."
  },
  {
    "term": "partnerzy i dostawcy",
    "definition": "Jeden z czterech wymiarów zarządzania produktami i usługami. Obejmuje relacje organizacji z innymi organizacjami zaangażowanymi w projektowanie, rozwój, wdrażanie, dostarczanie, wspieranie i/lub ciągłe doskonalenie usług."
  },
  {
    "term": "percepcja",
    "definition": "Drugi z trzech etapów, przez które doświadczenie jest interpretowane z biegiem czasu."
  },
  {
    "term": "pętla informacji zwrotnych",
    "definition": "Termin powszechnie stosowany w sytuacji, gdy część wyników wykonanej czynności zostaje wykorzystana jako nowy wkład."
  },
  {
    "term": "planowanie potencjału wykonawczego",
    "definition": "Działanie polegające na tworzeniu planu zarządzania zasobami w celu zaspokojenia popytu na usługi."
  },
  {
    "term": "Plany odzyskania po katastrofie",
    "definition": "Zestaw jasno zdefiniowanych planów określających, w jaki sposób organizacja odzyska sprawność po katastrofie oraz powróci do stanu sprzed niej, z uwzględnieniem czterech wymiarów zarządzania produktami i usługami."
  },
  {
    "term": "poczucie sprawczości (Felt Agency - FA)",
    "definition": "Określa, czy dana osoba ma rzeczywiste możliwości wyboru i działania (alternatywne ścieżki, możliwość cofnięcia działania, wsparcie człowieka, możliwość zakwestionowania)."
  },
  {
    "term": "podmiot zewnętrzny",
    "definition": "Interesariusz spoza organizacji."
  },
  {
    "term": "podróż usługi",
    "definition": "Suma działań i interakcji podejmowanych przez organizacje zaangażowane w relacje usługowe w celu wypełnienia swoich ról jako dostawca usług i konsument."
  },
  {
    "term": "Podstawowe Zasady ITIL",
    "definition": "Rekomendacje pomagające organizacji w każdych okolicznościach, niezależnie od zmian jej celów, strategii, rodzaju pracy lub struktury zarządzania."
  },
  {
    "term": "podstawy bezpiecznego uczestnictwa",
    "definition": "Projektowanie z myślą o bezpieczeństwie: wybór i kontrola, klarowność, domyślna prywatność, możliwość kontaktu z człowiekiem, ton bez oceniania."
  },
  {
    "term": "polityka",
    "definition": "Formalnie udokumentowane oczekiwania i intencje zarządcze, wykorzystywane do ukierunkowywania decyzji i działań."
  },
  {
    "term": "polityka bezpieczeństwa informacji",
    "definition": "Polityka regulująca podejście organizacji do zarządzania bezpieczeństwem informacji."
  },
  {
    "term": "popyt",
    "definition": "Wkład do systemu wartości oparty na szansach i potrzebach wewnętrznych i zewnętrznych interesariuszy."
  },
  {
    "term": "portfel produktów i usług",
    "definition": "Pełny zestaw produktów i usług zarządzanych przez organizację w całym ich cyklu życia."
  },
  {
    "term": "portfel usług",
    "definition": "Pełny zestaw produktów i usług zarządzanych przez organizację w całym ich cyklu życia."
  },
  {
    "term": "pośrednie przechwytywanie",
    "definition": "Sygnały wywnioskowane ze śladów lub artefaktów po fakcie."
  },
  {
    "term": "potwierdzalność",
    "definition": "Kryterium stosowane do oceny, czy wnioski są oparte na danych."
  },
  {
    "term": "poufność",
    "definition": "Cel związany z bezpieczeństwem polegający na zapewnianiu, że informacje nie są udostępniane ani ujawniane nieupoważnionym podmiotom."
  },
  {
    "term": "poważny incydent",
    "definition": "Incydent o znaczącym wpływie na działalność biznesową, który wymaga natychmiastowego skoordynowanego rozwiązania."
  },
  {
    "term": "poziom doświadczenia",
    "definition": "Zestaw miar, które określają oczekiwane lub osiągnięte doświadczenie użytkownika."
  },
  {
    "term": "Poziom usługi",
    "definition": "Zestaw miar określających oczekiwaną lub osiągniętą jakość usługi."
  },
  {
    "term": "pozyskiwanie zasobów",
    "definition": "Działanie polegające na planowaniu oraz pozyskiwaniu zasobów z określonego typu źródła, które może być wewnętrzne lub zewnętrzne, scentralizowane lub rozproszone, a także otwarte lub zastrzeżone."
  },
  {
    "term": "praca emocjonalna",
    "definition": "Wysiłek włożony w zarządzanie klimatem emocjonalnym interakcji — łagodzenie frustracji, wyjaśnianie opóźnień, przyjmowanie winy i utrzymywanie ludzkiego tonu. Objawia się również jako „obciążenie poznawcze\" i jest uznawana za pełnoprawną pracę, którą należy wspierać i współdzielić."
  },
  {
    "term": "praca poznawcza",
    "definition": "Wysiłek włożony w interpretację stanu systemu, zapamiętywanie i sekwencjonowanie kroków, uzgadnianie zasad i rozumienie wyborów; objawia się jako „obciążenie poznawcze\", może wzrastać pod wpływem zmian zwiększających to obciążenie, a narzędzia mogą go ograniczać lub wzmacniać (np. AI jako wzmacniacz poznawczy lub narzędzie przejmujące żmudne zadania)."
  },
  {
    "term": "praktyka",
    "definition": "Zestaw zasobów organizacyjnych zaprojektowanych do wykonywania pracy lub osiągania celu."
  },
  {
    "term": "praktyka analizy biznesowej",
    "definition": "Praktyka analizowania organizacji biznesowej lub pewnego elementu organizacji biznesowej w celu zdefiniowania jej potrzeb i zarekomendowania rozwiązań pozwalających zaspokoić te potrzeby i/lub rozwiązać problem biznesowy oraz tworzyć wartość dla interesariuszy."
  },
  {
    "term": "praktyka ciągłego doskonalenia",
    "definition": "Praktyka dostosowywania praktyk i usług organizacji do zmieniających się potrzeb biznesowych poprzez ciągłą identyfikację i doskonalenie wszystkich elementów uwzględnianych w skutecznym zarządzaniu produktami i usługami."
  },
  {
    "term": "praktyka monitorowania i zarządzania zdarzeniami",
    "definition": "Praktyka systematycznego obserwowania usług i komponentów usług oraz rejestrowania i raportowania wybranych zmian stanu zidentyfikowanych jako zdarzenia."
  },
  {
    "term": "praktyka pomiaru i raportowania",
    "definition": "Praktyka wspierania trafnego podejmowania decyzji oraz ciągłego doskonalenia poprzez zmniejszanie poziomu niepewności."
  },
  {
    "term": "praktyka projektowania usług",
    "definition": "Praktyka projektowania produktów i usług, które są zgodne z przeznaczeniem, zdatne do użytku i które mogą być dostarczane przez organizację i jej ekosystem."
  },
  {
    "term": "praktyka rozwoju i zarządzania oprogramowaniem",
    "definition": "Praktyka zapewniania, że aplikacje spełniają potrzeby interesariuszy w zakresie funkcjonalności, niezawodności, utrzymywalności, zgodności oraz audytowalności."
  },
  {
    "term": "praktyka service desk",
    "definition": "Praktyka zapewniania punktu wejścia oraz pojedynczego punktu kontaktu z dostawcą usługi dla wszystkich użytkowników, a także rejestrowania popytu na rozwiązywanie incydentów oraz realizacji wniosków o usługi."
  },
  {
    "term": "praktyka umożliwiania zmian",
    "definition": "Praktyka zapewniania właściwej oceny ryzyka, autoryzacji zmian do wprowadzenia i zarządzania harmonogramem zmian w celu maksymalizacji liczby udanych zmian usług i produktów."
  },
  {
    "term": "praktyka walidacji i testowania usług",
    "definition": "Praktyka zapewniania, że nowe lub zmienione produkty i usługi spełniają zdefiniowane wymagania."
  },
  {
    "term": "praktyka zarządzania",
    "definition": "Zestaw zasobów oraz zdolności organizacyjnych zaprojektowanych i przyjętych w celu wykonania pracy lub osiągnięcia celu."
  },
  {
    "term": "praktyka zarządzania architekturą",
    "definition": "Praktyka zapewniająca zrozumienie wszystkich poszczególnych elementów tworzących organizację i powiązań między nimi."
  },
  {
    "term": "praktyka zarządzania bezpieczeństwem informacji",
    "definition": "Praktyka ochrony organizacji poprzez zrozumienie ryzyka związanego z poufnością, integralnością i dostępnością informacji oraz zarządzanie nim."
  },
  {
    "term": "praktyka zarządzania ciągłością usług",
    "definition": "Praktyka zapewniania, że dostępność i wydajność usług są utrzymywane na wystarczającym poziomie w przypadku katastrofy."
  },
  {
    "term": "praktyka zarządzania dostawcami",
    "definition": "Praktyka zapewniania odpowiedniego zarządzania dostawcami organizacji i poziomami ich wydajności aby wspierać dostarczanie spójnych produktów i usług o uzgodnionej jakości."
  },
  {
    "term": "praktyka zarządzania dostępnością",
    "definition": "Praktyka zapewniania, że usługi dostarczają uzgodnione poziomy dostępności w celu zaspokojenia potrzeb klientów i użytkowników."
  },
  {
    "term": "praktyka zarządzania finansami usług",
    "definition": "Praktyka wspierania strategii i planów organizacji w zakresie zarządzania usługami poprzez zapewnienie, że zasoby finansowe i inwestycje organizacji są wykorzystywane w sposób efektywny."
  },
  {
    "term": "praktyka zarządzania incydentami",
    "definition": "Praktyka minimalizowania negatywnego wpływu incydentów poprzez jak najszybsze przywrócenie normalnego działania usługi."
  },
  {
    "term": "praktyka zarządzania infrastrukturą i platformami",
    "definition": "Praktyka nadzorowania infrastruktury i platform używanych przez organizację. Ta praktyka umożliwia monitorowanie dostępnych rozwiązań technologicznych, w tym rozwiązań pochodzących od podmiotów zewnętrznych."
  },
  {
    "term": "praktyka zarządzania katalogiem usług",
    "definition": "Praktyka zapewniania jednego źródła spójnych informacji o wszystkich usługach i ofertach usług oraz zapewniania, że są one dostępne dla odpowiednich odbiorców."
  },
  {
    "term": "praktyka zarządzania konfiguracją usług",
    "definition": "Praktyka zapewniania, że dokładne i wiarygodne informacje o konfiguracji usług oraz elementach konfiguracji, które je wspierają, są dostępne w razie potrzeby."
  },
  {
    "term": "praktyka zarządzania portfelem",
    "definition": "Praktyka zapewniająca, że organizacja dysponuje właściwym zestawem programów, projektów, produktów i usług do realizacji swojej strategii, przy uwzględnieniu własnych ograniczeń w zakresie finansowania i zasobów."
  },
  {
    "term": "praktyka zarządzania potencjałem wykonawczym i wydajnością",
    "definition": "Praktyka zapewniania, że usługi osiągają uzgodnione i oczekiwane poziomy wydajności, zaspokajając obecny i przyszły popyt w sposób efektywny kosztowo."
  },
  {
    "term": "praktyka zarządzania poziomem świadczenia usług",
    "definition": "Praktyka ustalania jasnych biznesowych celów wydajności usług, aby świadczenie usługi mogło być odpowiednio ocenione, monitorowane i zarządzane względem realizacji tych celów."
  },
  {
    "term": "praktyka zarządzania problemami",
    "definition": "Praktyka zmniejszania prawdopodobieństwa wystąpienia i wpływu incydentów poprzez identyfikację faktycznych i potencjalnych przyczyn incydentów oraz zarządzanie obejściami i znanymi błędami."
  },
  {
    "term": "praktyka zarządzania projektami",
    "definition": "Praktyka zapewniająca skuteczną realizację wszystkich projektów organizacji."
  },
  {
    "term": "praktyka zarządzania relacjami",
    "definition": "Praktyka nawiązywania i pielęgnowania relacji między organizacją a jej interesariuszami na poziomie strategicznym i taktycznym."
  },
  {
    "term": "praktyka zarządzania ryzykiem",
    "definition": "Praktyka zapewniania zrozumienia ryzyka i skutecznego zarządzania nim przez organizację."
  },
  {
    "term": "praktyka zarządzania strategią",
    "definition": "Praktyka formułowania celów organizacji oraz przyjmowania kierunków działań i alokacji zasobów niezbędnych do osiągnięcia tych celów."
  },
  {
    "term": "praktyka zarządzania wdrożeniami",
    "definition": "Praktyka przenoszenia nowego lub zmienionego sprzętu, oprogramowania, dokumentacji, procesów lub dowolnego innego komponentu usługi do jednego z kontrolowanych środowisk."
  },
  {
    "term": "praktyka zarządzania wiedzą",
    "definition": "Praktyka utrzymywania i doskonalenia skutecznego, wydajnego oraz wygodnego wykorzystania informacji i wiedzy w organizacji."
  },
  {
    "term": "praktyka zarządzania wnioskami o usługi",
    "definition": "Praktyka wspierania uzgodnionej jakości usługi poprzez obsługę wszystkich wcześniej zdefiniowanych, inicjowanych przez użytkownika wniosków o usługi w sposób efektywny i przyjazny dla użytkownika."
  },
  {
    "term": "praktyka zarządzania wydaniami",
    "definition": "Praktyka udostępniania nowych i zmienionych usług oraz funkcji do użytku."
  },
  {
    "term": "praktyka zarządzania zasobami IT",
    "definition": "Praktyka planowania pełnego cyklu życia wszystkich zasobów IT i zarządzania nim."
  },
  {
    "term": "praktyka zarządzania zasobami ludzkimi i talentami",
    "definition": "Praktyka zapewniania, że organizacja dysponuje właściwymi osobami z odpowiednimi umiejętnościami i wiedzą, które pełnią właściwe role do realizacji jej celów biznesowych."
  },
  {
    "term": "praktyka zarządzania zmianami organizacyjnymi",
    "definition": "Praktyka zapewniająca płynne i zakończone sukcesem wdrażanie zmian w organizacji oraz osiąganie trwałych korzyści dzięki zarządzaniu ludzkimi aspektami tych zmian."
  },
  {
    "term": "prędkość organizacyjna",
    "definition": "Szybkość, skuteczność i sprawność, z jaką działa organizacja. Prędkość organizacyjna wpływa na czas wprowadzenia na rynek, jakość, bezpieczeństwo, koszty oraz ryzyka."
  },
  {
    "term": "preferencje interakcji pośredniczonych",
    "definition": "Komfort w interakcjach pośredniczonych cyfrowo w porównaniu z bezpośrednimi."
  },
  {
    "term": "priorytet zadania",
    "definition": "Istotność zadania w stosunku do innych zadań. Zadania o wyższym priorytecie powinny być realizowane w pierwszej kolejności. Priorytet jest definiowany w kontekście wszystkich zadań w backlogu."
  },
  {
    "term": "priorytetyzacja",
    "definition": "Działanie polegające na wyborze zadań do wykonania w pierwszej kolejności, gdy niemożliwe jest przydzielenie zasobów do wszystkich zadań w backlogu."
  },
  {
    "term": "problem",
    "definition": "Przyczyna lub potencjalna przyczyna jednego lub wielu incydentów."
  },
  {
    "term": "procedura",
    "definition": "Udokumentowany sposób przeprowadzenia działania lub procesu."
  },
  {
    "term": "proces",
    "definition": "Zestaw wzajemnie powiązanych lub oddziałujących na siebie działań, które przekształcają wkłady (dane wejściowe) w wyniki. Procesy określają sekwencję działań oraz zależności pomiędzy nimi."
  },
  {
    "term": "produkt",
    "definition": "Konfiguracja zasobów organizacji zaprojektowana w celu oferowania wartości konsumentowi."
  },
  {
    "term": "produkt cyfrowy",
    "definition": "Połączenie zasobów organizacji opartych na technologii cyfrowej, zaprojektowane w celu dostarczenia wartości konsumentom."
  },
  {
    "term": "produkty i usługi cyfrowe",
    "definition": "Celowe zasoby cyfrowe, które mogą być konsumowane w relacji dostawca–konsument lub używane niezależnie po pozyskaniu."
  },
  {
    "term": "program",
    "definition": "Zestaw powiązanych projektów i działań oraz struktura organizacyjna utworzone w celu kierowania nimi i ich nadzorowania."
  },
  {
    "term": "projekt",
    "definition": "Tymczasowa struktura utworzona w celu dostarczenia jednego lub więcej produktów biznesowych zgodnie z uzgodnionym uzasadnieniem biznesowym."
  },
  {
    "term": "proporcjonalna wielkość",
    "definition": "Określa, czy skala proponowanego działania odpowiada sile sygnałów."
  },
  {
    "term": "prototyp produktu/usługi",
    "definition": "Początkowa wersja produktu lub usługi, która demonstruje jego podstawową formę, funkcjonalność oraz możliwości operacyjne. Jest wykorzystywany do testowania i udoskonalania projektu produktów lub usług, ich funkcjonalności, a także do weryfikacji hipotez. Prototypy różnią się stopniem złożoności i przeznaczeniem, od wizualnych makiet po w pełni funkcjonalne modele."
  },
  {
    "term": "przegląd po wdrożeniu (Post-Implementation Review - PIR)",
    "definition": "Przegląd po wdrożeniu zmiany w celu oceny jej sukcesu i zidentyfikowania możliwości doskonalenia."
  },
  {
    "term": "przejrzystość",
    "definition": "Czytelność działań i decyzji dla osób, których dotyczą."
  },
  {
    "term": "przenoszalność",
    "definition": "Kryterium stosowane do oceny możliwości zastosowania dowodów w innych kontekstach."
  },
  {
    "term": "przepustowość",
    "definition": "Miara ilości pracy wykonanej przez produkt, usługę lub inny system w danym przedziale czasu."
  },
  {
    "term": "Przeznaczenie",
    "definition": "Przeznaczeniem organizacji jest powód, dla którego organizacja istnieje. Przeznaczenie opisuje długoterminowe zamierzenia organizacji oraz rolę, jaką odgrywa ona w świecie. Przeznaczeniem jest „dlaczego” organizacji i odpowiada na pytanie „W jakim biznesie działamy?”"
  },
  {
    "term": "przeznaczenie organizacji",
    "definition": "Opisuje, co organizacja robi dla swoich konsumentów i innych interesariuszy oraz dlaczego."
  },
  {
    "term": "przypadek użycia",
    "definition": "Realistyczny, praktyczny scenariusz wykorzystywany do definiowania wymagań funkcjonalnych oraz projektowania testów."
  },
  {
    "term": "przywództwo",
    "definition": "Zdolność do inspirowania, wpływania, motywowania i wspierania osób, zespołów i organizacji w ich pracy na rzecz określonej wizji."
  },
  {
    "term": "quick win (szybka wygrana)",
    "definition": "Usprawnienie, od którego oczekuje się zwrotu z inwestycji w krótkim czasie, przy relatywnie niewielkich kosztach i wysiłku."
  },
  {
    "term": "Reagowanie na sygnały (Signal Responsiveness - SR)",
    "definition": "To, jak szybko słabe sygnały wyzwalają potwierdzenie i działanie."
  },
  {
    "term": "Rejestr Ciągłego Doskonalenia (CIR)",
    "definition": "Wspólny portfel proponowanych inicjatyw doskonalących."
  },
  {
    "term": "rejestr zasobów",
    "definition": "Baza danych lub lista zasobów służąca do rejestrowania kluczowych atrybutów, takich jak właścicielstwo i wartość finansowa."
  },
  {
    "term": "relacja kooperacyjna",
    "definition": "Wynegocjowane uzgodnienie, w którym strony uwzględniają w umowie SLA cele dotyczące doświadczeń w zakresie UWSE (użyteczność, gwarancja, zrównoważony rozwój i doświadczenie) oraz zobowiązania dotyczące informacji zwrotnej, traktując miary jako hipotezy. Zakres widoczności jest szerszy niż w relacji podstawowej, co umożliwia monitorowanie celów dotyczących doświadczenia przy zachowaniu odrębnego nadzoru."
  },
  {
    "term": "Relacja oparta na współpracy (partnerstwo)",
    "definition": "Relacja między dwiema organizacjami, która obejmuje ścisłą współpracę dla osiągnięcia wspólnych celów."
  },
  {
    "term": "relacja podstawowa",
    "definition": "Uzgodnienie transakcyjne z ustalonymi przez dostawcę, stałymi warunkami, często z umowami SLA skoncentrowanymi na gwarancji jako formalnym punkcie odniesienia; doświadczenie jest w dużej mierze zakładane z góry i nadzorowane przez sygnały rynkowe. Zakres widoczności jest najwęższy spośród trzech typów relacji usługowych, dlatego wiele tarć pozostaje ukrytych przed drugą stroną."
  },
  {
    "term": "Relacja usługowa",
    "definition": "Kooperacja między dostawcą usług a korzystającym z usług. Relacje usługowe obejmują świadczenie usług, wykorzystanie usługi oraz zarządzanie relacjami usługowymi."
  },
  {
    "term": "reprezentacja",
    "definition": "Formalnie delegowane ustalenie, w którym rola jest wykonywana przez upoważniony podmiot działający w imieniu posiadacza roli w kontaktach z innym podmiotem. Osoba obejmująca rolę zachowuje ostateczną rozliczalność; przedstawiciel działa w określonym zakresie i czasie."
  },
  {
    "term": "rezultat",
    "definition": "Skutek dla interesariusza możliwy do osiągnięcia dzięki co najmniej jednemu wynikowi."
  },
  {
    "term": "rola interesariusza",
    "definition": "Określony potencjał realizowany przez interesariusza (np. użytkownika, klienta, sponsora, agenta, mocodawcę, osobę umożliwiającą)."
  },
  {
    "term": "różnorodność metod",
    "definition": "Sygnały generowane różnymi metodami, które wzajemnie się potwierdzają."
  },
  {
    "term": "rozwiązanie",
    "definition": "Działanie polegające na rozwiązaniu incydentu lub problemu."
  },
  {
    "term": "Rozwój sterowany zachowaniem (Behaviour-Driven Development - BDD)",
    "definition": "Metoda tworzenia oprogramowania, która kładzie nacisk na zachowania mające znaczenie dla interesariuszy, a nie na niskopoziomową funkcjonalność jednostkową. Na przykład, zamiast pisać testy w języku zorientowanym na programistów, BDD promuje użycie wspólnego, dziedzinowego języka (Domain-Specific Language DSL), który może być czytany i rozumiany przez programistów, inżynierów QA, właścicieli produktu, a nawet nietechnicznych analityków biznesowych."
  },
  {
    "term": "Rozwój ukierunkowany testami (TDD)",
    "definition": "Metoda tworzenia oprogramowania, w której developer pisze niezaliczany zautomatyzowany test przed napisaniem kodu produkcyjnego, który ma on zweryfikować. Opiera się na pętli Red-Green-Refactor: napisanie testu, który zakończy się niepowodzeniem (Red), napisanie wystarczającej ilości kodu, aby test został zaliczony (Green), a następnie uporządkowanie kodu (Refactor)."
  },
  {
    "term": "ryzyko",
    "definition": "Możliwe zdarzenie, które mogłoby spowodować szkody lub straty albo utrudnić osiągnięcie zamierzonych celów."
  },
  {
    "term": "rzetelność",
    "definition": "Kryterium używane do oceny stabilności i niezawodności dowodów w czasie."
  },
  {
    "term": "ścieżka audytu",
    "definition": "Zarejestrowane dowody wspierające potwierdzalność."
  },
  {
    "term": "ścieżka podróży",
    "definition": "Rzeczywista trasa pokonywana przez indywidualnego konsumenta lub interesariusza w trakcie podróży usługi. Odzwierciedla doświadczenie — wartość prawdziwie doświadczoną, a nie zakładaną."
  },
  {
    "term": "sekwencyjna wiarygodność",
    "definition": "Sygnały mają sens w czasie i kolejności."
  },
  {
    "term": "service desk",
    "definition": "Punkt komunikacji między dostawcą usług a wszystkimi jego użytkownikami."
  },
  {
    "term": "Sieć Dostarczania Treści (Content Delivery Network - CDN)",
    "definition": "Rozproszony system serwerów rozmieszczonych strategicznie na całym świecie w celu szybkiego i niezawodnego dostarczania użytkownikom końcowym treści internetowych, takich jak strony HTML, obrazy, filmy, skrypty i inne zasoby."
  },
  {
    "term": "Site Reliability Engineering (SRE)",
    "definition": "Dyscyplina wykorzystująca aspekty inżynierii oprogramowania i stosująca je do problemów związanych z infrastrukturą i eksploatacją. Jej głównym celem jest tworzenie skalowalnych i wysoce niezawodnych systemów oprogramowania."
  },
  {
    "term": "skuteczność",
    "definition": "Miara mówiąca o tym, czy cele praktyki, usługi lub działania zostały osiągnięte."
  },
  {
    "term": "specyfikacja",
    "definition": "Udokumentowany opis właściwości produktu, usługi lub innego elementu konfiguracji."
  },
  {
    "term": "specyfikacja produkt/usługi",
    "definition": "Szczegółowy dokument, który określa krytyczne aspekty, wymagania oraz cechy produktu lub usługi, które mają zostać wytworzone. Zazwyczaj zawiera opisy cech i funkcjonalności produktów lub usług, wymagania techniczne, kryteria wydajności oraz szczegóły interfejsu użytkownika."
  },
  {
    "term": "spersonalizowany wzorzec zaangażowania",
    "definition": "Sekwencja interakcji, w której doświadczenie jest kształtowane wcześniej w cyklu życia produktów i usług niż w przypadku standardowej oferty."
  },
  {
    "term": "spójność kierunkowa",
    "definition": "Sygnały wskazują ten sam kierunek w odniesieniu do rezultatów."
  },
  {
    "term": "sponsor",
    "definition": "Rola autoryzująca budżet na wykorzystanie usług."
  },
  {
    "term": "sponsor dostawcy",
    "definition": "Rola, która nadzoruje ogólną wydajność, wiarygodność i spójność operacyjną."
  },
  {
    "term": "sponsor konsumenta",
    "definition": "Rola autoryzująca budżet na wykorzystanie produktów i usług."
  },
  {
    "term": "sprawność",
    "definition": "Miara mówiąca o tym, czy w danej praktyce, usłudze lub czynności wykorzystano odpowiednią ilość zasobów."
  },
  {
    "term": "sprawność przepływu",
    "definition": "Miara wskazująca procentowy udział czasu cyklu (lub czasu dodającego wartość) w czasie realizacji."
  },
  {
    "term": "sprint",
    "definition": "Ustalony przedział czasowy (zazwyczaj 2–4 tygodnie) na tworzenie wybranych funkcji z backlogu."
  },
  {
    "term": "Średni czas między awariami (Mean Time Between Failures - MTBF)",
    "definition": "Miara częstotliwości awarii usługi lub innego elementu konfiguracji."
  },
  {
    "term": "Średni czas przywracania usługi (Mean Time To Restore Service - MTRS)",
    "definition": "Miara szybkości przywracania usługi po awarii."
  },
  {
    "term": "środowisko",
    "definition": "Część infrastruktury IT wykorzystywana do określonego celu, na przykład środowisko „live” lub środowisko testowe. Środowisko może również oznaczać warunki zewnętrzne mające na coś wpływ."
  },
  {
    "term": "środowisko \"live\"",
    "definition": "Kontrolowane środowisko wykorzystywane w eksploatacji cyfrowych produktów i usług dostarczanych konsumentom usług."
  },
  {
    "term": "środowisko developerskie",
    "definition": "Środowisko wykorzystywane do tworzenia lub modyfikowania usług IT lub aplikacji."
  },
  {
    "term": "środowisko testowe",
    "definition": "Kontrolowane środowisko utworzone w celu testowania produktów, usług bądź innych elementów konfiguracji."
  },
  {
    "term": "stan (emocjonalny)",
    "definition": "Wewnętrzny stan emocjonalny, który nadaje barwę doświadczeniom."
  },
  {
    "term": "stan (fizyczny)",
    "definition": "Wewnętrzne odczucia fizyczne (napięcie, ulga, zmęczenie)."
  },
  {
    "term": "stan (obserwowalny)",
    "definition": "Bieżące warunki ludzi i ich środowiska, wykorzystywane do odczuwania doświadczeń, zazwyczaj obserwowane w połączeniu z epizodami."
  },
  {
    "term": "stan odniesienia",
    "definition": "Raport lub metryka służąca jako punkt wyjścia, względem którego można ocenić postęp lub zmianę."
  },
  {
    "term": "stan wewnętrzny",
    "definition": "Oczekiwania, wewnętrzne stany emocjonalne, poznawcze i fizyczne oraz wewnętrzne zaangażowanie wobec drugiego współtwórcy i produktów oraz usług."
  },
  {
    "term": "standardowy wzorzec zaangażowania",
    "definition": "Sekwencja interakcji, w której doświadczenie jest kształtowane później w cyklu życia produktów i usług cyfrowych niż w przypadku standardowej oferty."
  },
  {
    "term": "stany emocjonalne",
    "definition": "Wewnętrzne uczucia, obok stanów poznawczych i odczuć fizycznych człowieka."
  },
  {
    "term": "stany poznawcze",
    "definition": "Wewnętrzne myśli i osądy, takie jak przekonania i oczekiwania, wraz ze stanami emocjonalnymi i odczuciami fizycznymi człowieka."
  },
  {
    "term": "status",
    "definition": "Opis konkretnych stanów, które jednostka może mieć w danym momencie."
  },
  {
    "term": "stawianie hipotez",
    "definition": "Trzeci z czterech trybów doskonalenia, odpowiedni dla złożonych systemów ludzkich; następuje po zauważaniu i interpretowaniu, a przed eksperymentowaniem."
  },
  {
    "term": "strategia",
    "definition": "Zbiór decyzji i planów, który umożliwia organizacji realizację jej przeznaczenia i dążenie do osiągnięcia wizji. Strategiczne decyzje i plany mogą być wyrażone jako architektury, pozycje i portfele."
  },
  {
    "term": "strategia cyfrowa",
    "definition": "Zestaw decyzji oraz planów, który definiuje, w jaki sposób organizacja wykorzystuje technologię cyfrową do wypełnienia swojego przeznaczenia i dążenia do urzeczywistnienia wizji."
  },
  {
    "term": "strumień wartości",
    "definition": "Sekwencja kroków, które organizacja wykorzystuje do tworzenia i dostarczania produktów oraz usług konsumentowi usługi."
  },
  {
    "term": "strumienie wartości i procesy",
    "definition": "Jeden z czterech wymiarów zarządzania produktami i usługami. Definiuje działania, przepływy pracy, mechanizmy kontrolne i procedury niezbędne do osiągnięcia uzgodnionych celów."
  },
  {
    "term": "swarming",
    "definition": "Technika rozwiązywania różnorodnych złożonych zadań. W swarmingu wiele osób o różnych specjalizacjach pracuje wspólnie nad zadaniem, aż stanie się jasne, które kompetencje są najbardziej istotne i potrzebne."
  },
  {
    "term": "świadczenie usług",
    "definition": "Działania wykonywane przez organizację w celu dostarczania usług. Obejmują one zarządzanie zasobami dostawcy skonfigurowanymi na potrzeby świadczenia usługi, zapewnienie użytkownikom dostępu do tych zasobów, realizację uzgodnionych działań usługowych, zarządzanie poziomem świadczenia usług oraz ciągłe doskonalenie. Mogą również obejmować dostawę dóbr."
  },
  {
    "term": "sygnał",
    "definition": "Pojedynczy zaobserwowany element surowych danych liczbowych lub opisowych dotyczących epizodu lub stanu, zarejestrowany przed agregacją lub interpretacją."
  },
  {
    "term": "sygnały narracyjne",
    "definition": "Słowa, historie, obserwacje oraz artefakty opisujące postrzeganie, kontekst oraz wyjaśnienia (jakościowe „dlaczego\"/„jak\" stojące za tym, co się wydarzyło)."
  },
  {
    "term": "sygnały numeryczne",
    "definition": "Ilościowo ustrukturyzowane miary (liczby, wskaźniki/proporcje i czasy trwania) z systemów, telemetrii lub ustrukturyzowanych ankiet (co/ile/kiedy)."
  },
  {
    "term": "syntetyczne sygnały przechwytywania",
    "definition": "Sygnały generowane przez sondy strukturalne lub symulacje."
  },
  {
    "term": "system",
    "definition": "Kombinacja oddziałujących na siebie elementów zorganizowanych i utrzymywanych, by osiągnąć co najmniej jeden z określonych celów."
  },
  {
    "term": "System Wartości ITIL (ITIL VS)",
    "definition": "Model przedstawiający, jak wszystkie komponenty i działania organizacji współpracują, aby umożliwić tworzenie wartości poprzez produkty i usługi cyfrowe."
  },
  {
    "term": "system zarządzania",
    "definition": "System wzajemnie powiązanych elementów ustanawiających politykę i cele oraz umożliwiający ich osiągnięcie."
  },
  {
    "term": "system zarządzania konfiguracją (CMS)",
    "definition": "Zestaw narzędzi, danych oraz informacji używanych do wspierania zarządzania konfiguracją usług."
  },
  {
    "term": "szansa",
    "definition": "Możliwość dodania wartości dla interesariuszy lub usprawnienia organizacji."
  },
  {
    "term": "szeroki rozkład",
    "definition": "Sygnały pochodzące z wielu ról i kontekstów, a nie tylko z jednego źródła."
  },
  {
    "term": "Sztuczna Inteligencja (AI)",
    "definition": "Zdolność systemów cyfrowych do wykonywania zadań, które normalnie wymagają ludzkiej inteligencji, takich jak uczenie się na podstawie danych, rozpoznawanie wzorców, przewidywanie lub wspieranie podejmowania decyzji."
  },
  {
    "term": "technologia cyfrowa",
    "definition": "Każda technologia, która digitalizuje coś lub przetwarza dane cyfrowe."
  },
  {
    "term": "technologia operacyjna",
    "definition": "Rozwiązania sprzętowe i programowe, które wykrywają lub powodują zmiany w procesach fizycznych poprzez bezpośrednie monitorowanie i/lub kontrolowanie urządzeń fizycznych, takich jak zawory, pompy itp."
  },
  {
    "term": "testowanie",
    "definition": "Działanie, w ramach którego system lub komponent jest uruchamiany w określonych warunkach, wyniki są obserwowane lub zapisywane, a następnie dokonywana jest ocena wybranego aspektu lub komponentu systemu."
  },
  {
    "term": "testowanie negatywne",
    "definition": "Rodzaj testowania, który sprawdza, czy funkcja działa zgodnie z oczekiwaniami przy użyciu nieprawidłowych lub nieoczekiwanych danych wejściowych."
  },
  {
    "term": "testowanie niefunkcjonalne",
    "definition": "Rodzaj testowania, który sprawdza, jak system funkcjonuje, a nie co robi."
  },
  {
    "term": "testowanie pozytywne",
    "definition": "Rodzaj testowania, który sprawdza, czy funkcja działa zgodnie z oczekiwaniami przy użyciu prawidłowych i poprawnych danych wejściowych."
  },
  {
    "term": "testowanie regresyjne",
    "definition": "Rodzaj testowania, który sprawdza, czy zmiany w kodzie nie wpłynęły negatywnie na istniejącą funkcjonalność."
  },
  {
    "term": "tożsamość",
    "definition": "Unikalna nazwa używana do identyfikacji i nadawania praw dostępu do systemu użytkownikowi, osobie lub roli."
  },
  {
    "term": "transakcja",
    "definition": "Jednostka pracy obejmująca wymianę pomiędzy co najmniej dwoma uczestnikami lub systemami."
  },
  {
    "term": "transformacja",
    "definition": "Pojedynczy program/projekt/wysiłek transformacyjny, który właściciel/sponsor(zy) musi pomyślnie zrealizować, składający się z wielu czynności, zazwyczaj podzielonych na wiele strumieni pracy."
  },
  {
    "term": "transformacja cyfrowa",
    "definition": "Strategiczne przyjęcie i integracja technologii cyfrowych we wszystkich obszarach organizacji, fundamentalnie zmieniające sposób, w jaki organizacja działa oraz tworzy wartość dla klientów i innych interesariuszy."
  },
  {
    "term": "triangulacja",
    "definition": "Połączenie niezależnych, odmiennych sygnałów w celu uzyskania bardziej wiarygodnej oceny."
  },
  {
    "term": "tryby doskonalenia",
    "definition": "Cztery tryby pracy z wyzwaniami dotyczącymi złożonych doświadczeń: zauważanie, interpretowanie, stawianie hipotez i eksperymentowanie."
  },
  {
    "term": "Umowa o Poziomie Doświadczenia (XLA - Experience Level Agreement)",
    "definition": "Udokumentowana umowa między dostawcą usług a klientem, która określa uzgodniony poziom doświadczenia dla usługi."
  },
  {
    "term": "umowa SLA (umowa o gwarantowanym poziomie świadczenia usług)",
    "definition": "Udokumentowana umowa pomiędzy dostawcą usługi a klientem, która określa świadczone usługi oraz uzgodniony poziom dla każdej z nich."
  },
  {
    "term": "umożliwiający strumień wartości",
    "definition": "Strumień wartości, który umożliwia tworzenie wartości dla klientów wewnętrznych w celu wspierania głównych strumieni wartości organizacji."
  },
  {
    "term": "usługa",
    "definition": "Sposób umożliwiania współtworzenia wartości poprzez facylitację rezultatów oczekiwanych przez klienta, który nie musi zarządzać specyficznymi kosztami i ryzykiem."
  },
  {
    "term": "usługa cyfrowa",
    "definition": "Usługa, która całkowicie lub w dużej części opiera się na produktach cyfrowych."
  },
  {
    "term": "usługa IT",
    "definition": "Usługa oparta na wykorzystaniu technologii informatycznych."
  },
  {
    "term": "utrzymywalność",
    "definition": "Łatwość naprawy lub modyfikacji usługi lub innego elementu."
  },
  {
    "term": "uzasadnienie biznesowe",
    "definition": "Uzasadnienie wydatkowania zasobów organizacyjnych dostarczające informacji o kosztach, korzyściach, opcjach, ryzykach oraz zagadnieniach."
  },
  {
    "term": "użyteczność",
    "definition": "Funkcjonalność zapewniana przez produkt lub usługę w celu spełniania określonych potrzeb. Użyteczność może być rozumiana w sensie „czynności wykonywanych przez usługę” i może być zastosowana do ustalenia, czy usługa jest „zgodna z przeznaczeniem”. Aby usługa charakteryzowała się użytecznością, musi wspierać działania konsumenta lub usuwać jego ograniczenia. Wiele usług pełni obie te funkcje."
  },
  {
    "term": "użytkownik",
    "definition": "Rola korzystająca z usług."
  },
  {
    "term": "walidacja",
    "definition": "Działanie polegające na potwierdzeniu, że proponowany projekt produktu i usługi spełnia uzgodnione wymagania oraz na ustaleniu kryteriów akceptacji dla kolejnych etapów cyklu życia."
  },
  {
    "term": "warstwa",
    "definition": "Podzbiór etapów związanych ze wspólnym tematem. Istnieją cztery warstwy: nadzór, pozycjonowanie, wykonanie i uczenie się."
  },
  {
    "term": "warstwa funkcjonalna",
    "definition": "Użytkowy/zadaniowy wymiar interakcji, obok warstwy relacyjnej."
  },
  {
    "term": "warstwa relacyjna",
    "definition": "Wymiar relacji/znaczenia interakcji; obok warstwy funkcjonalnej."
  },
  {
    "term": "wartość",
    "definition": "Dostrzegane korzyści, użyteczność lub określone znaczenie."
  },
  {
    "term": "wartość docelowa",
    "definition": "Pożądany próg dla KPI; część łańcucha hipotez."
  },
  {
    "term": "wartość rzeczywista",
    "definition": "Obserwowana wartość epizodu lub stanu względem kluczowego wskaźnika wydajności (KPI)."
  },
  {
    "term": "wartość usługi",
    "definition": "Dostrzegane korzyści, użyteczność i znaczenie usługi."
  },
  {
    "term": "wartości",
    "definition": "Przekonania i normy współdzielone przez członków organizacji, które wpływają na zachowanie i interakcje jednostek, sposób podejmowania decyzji oraz sposób, w jaki osobiste cele i motywy są zgodne z przeznaczeniem i celami organizacji."
  },
  {
    "term": "wdrożenie",
    "definition": "Przeniesienie dowolnego komponentu usługi do kontrolowanego środowiska."
  },
  {
    "term": "wdrożenie pilotażowe",
    "definition": "Testowe wdrożenie usługi o ograniczonym zakresie w środowisku produkcyjnym."
  },
  {
    "term": "weryfikacja z uczestnikiem",
    "definition": "Zaproszenie osób reprezentowanych do potwierdzenia, że interpretacje odpowiadają ich punktowi widzenia."
  },
  {
    "term": "wiarygodność",
    "definition": "Kryterium oceny wiarygodności dowodów."
  },
  {
    "term": "wizja",
    "definition": "Zdefiniowana aspiracja dotycząca tego, czym organizacja chciałaby stać się w przyszłości."
  },
  {
    "term": "Wniosek o usługę",
    "definition": "Wniosek użytkownika lub upoważnionego przedstawiciela użytkownika inicjujący działanie usługowe, które zostało uzgodnione jako normalna część świadczenia usługi."
  },
  {
    "term": "Wniosek o zmianę (RfC)",
    "definition": "Opis proponowanej zmiany zgłoszony przez interesariusza."
  },
  {
    "term": "współtworzenie wartości",
    "definition": "Wspólny proces, w którym dostawcy usług, konsumenci i inni interesariusze wspólnie tworzą wartość poprzez wykorzystanie produktów i usług, łącząc zasoby, możliwości i działania w ramach relacji usługowej w celu osiągnięcia pożądanych rezultatów."
  },
  {
    "term": "współzależność cyfrowego doświadczenia pracownika",
    "definition": "Współzależność pomiędzy cyfrowym doświadczeniem pracownika (DEX) a pozacyfrowymi czynnikami doświadczenia pracownika (takimi jak zespół, kultura organizacyjna, miejsce pracy)."
  },
  {
    "term": "wycofanie",
    "definition": "Czynność polegająca na trwałym wycofaniu produktu, usługi lub innego elementu konfiguracji z użycia."
  },
  {
    "term": "wydajność",
    "definition": "Miara tego, co zostało osiągnięte lub dostarczone przez system, osobę, zespół, praktykę lub usługę."
  },
  {
    "term": "wydanie",
    "definition": "Wersja produktu, usługi lub innego elementu konfiguracji albo zbioru elementów konfiguracji, która jest udostępniona do użycia."
  },
  {
    "term": "wymagania dotyczące użyteczności",
    "definition": "Wymagania funkcjonalne, które zostały zdefiniowane przez klienta i są unikalne dla konkretnego produktu."
  },
  {
    "term": "wymagania gwarancji",
    "definition": "Zazwyczaj są to wymagania niefunkcjonalne rejestrowane jako dane od kluczowych interesariuszy i z innych praktyk."
  },
  {
    "term": "wynik",
    "definition": "Materialny lub niematerialny przedmiot dostawy."
  },
  {
    "term": "wzorzec wykonania",
    "definition": "Wybrane podejście do indywidualnej inicjatywy lub działania. Istnieją trzy wzorce wykonania: opanuj, odkrywaj, wdrażaj."
  },
  {
    "term": "zaangażowanie",
    "definition": "Umotywowany stan wewnętrzny wobec innego podmiotu, przejawiający się obserwowalnym zachowaniem."
  },
  {
    "term": "zakres widoczności",
    "definition": "Suma aspektów organizacji konsumenta usługi widoczna dla dostawcy usługi oraz aspektów organizacji dostawcy usługi widocznych dla konsumenta usługi."
  },
  {
    "term": "zapis",
    "definition": "Dokument stwierdzający osiągnięte rezultaty i przedstawiający dowody przeprowadzonych działań."
  },
  {
    "term": "zapis konfiguracji",
    "definition": "Zapis zawierający szczegóły elementu konfiguracji (CI). Każdy zapis konfiguracji dokumentuje cykl życia pojedynczego elementu konfiguracji (CI). Zapisy konfiguracji są przechowywane w bazie zarządzania konfiguracją (CMDB)."
  },
  {
    "term": "zapisane spostrzeżenie",
    "definition": "Zapis wspierający potwierdzalność poprzez ujawnienie stanowiska interpretatora."
  },
  {
    "term": "zapytanie użytkownika",
    "definition": "Interakcja (na przykład rozmowa telefoniczna lub czat) z service desk, zainicjowana przez użytkownika lub jego przedstawiciela. Zapytanie użytkownika może skutkować zarejestrowaniem incydentu lub wniosku o usługę."
  },
  {
    "term": "zarządzanie produktami i usługami cyfrowymi",
    "definition": "Zestaw wyspecjalizowanych zdolności organizacyjnych umożliwiających współtworzenie wartości dla klientów za pomocą produktów i usług cyfrowych."
  },
  {
    "term": "Zarządzanie relacjami usługowymi",
    "definition": "Wspólne działania wykonywane przez dostawcę usług i korzystającego z usług w celu zapewnienia ciągłego współtworzenia wartości na podstawie uzgodnionych i dostępnych ofert usług."
  },
  {
    "term": "Zarządzanie ryzykiem",
    "definition": "Skoordynowane działania mające na celu kierowanie organizacją i sprawowanie nad nią kontroli."
  },
  {
    "term": "zarządzanie usługami",
    "definition": "Zestaw wyspecjalizowanych zdolności organizacyjnych umożliwiających współtworzenie wartości dla klientów za pomocą usług."
  },
  {
    "term": "zasady architektury",
    "definition": "Zestaw norm i zasad dotyczących wykorzystywania i wdrażania wszystkich zasobów i aktywów w całej organizacji."
  },
  {
    "term": "zasób",
    "definition": "Personel, materiały, środki finansowe lub inny element wymagany do realizacji działania lub osiągnięcia celu. Zasoby wykorzystywane przez organizację mogą być jej własnością lub być używane na podstawie umowy z właścicielem zasobu."
  },
  {
    "term": "zasób IT",
    "definition": "Każdy wartościowy finansowo komponent, który może przyczynić się do dostarczania produktu lub usługi IT."
  },
  {
    "term": "zatwierdzający zmiany",
    "definition": "Osoba lub grupa odpowiedzialna za autoryzację zmiany."
  },
  {
    "term": "zaufanie",
    "definition": "Gotowość do bycia podatnym na działania innego podmiotu, ponieważ oczekuje się, że ten drugi podmiot zrobi coś ważnego, nawet jeśli nie można go monitorować ani kontrolować. Często wyrażane w kategoriach zdolności, integralności i życzliwości."
  },
  {
    "term": "zauważanie",
    "definition": "Pierwszy tryb doskonalenia, odpowiedni dla złożonych systemów ludzkich; przed interpretowaniem, stawianiem hipotez i eksperymentowaniem."
  },
  {
    "term": "zdarzenie",
    "definition": "Jakakolwiek zmiana stanu istotna dla zarządzania produktem, usługą lub innym elementem konfiguracji."
  },
  {
    "term": "zdolność",
    "definition": "Umiejętności/kompetencje, które pozwalają podmiotowi być skutecznym w określonej dziedzinie. Wraz z integralnością i życzliwością stanowi główny element postrzeganej wiarygodności."
  },
  {
    "term": "zdolność",
    "definition": "Zdolność organizacji, osoby, procesu, aplikacji, elementu konfiguracji lub usługi IT do wykonywania działania."
  },
  {
    "term": "zdyscyplinowane podejmowanie decyzji",
    "definition": "Stosowanie podejścia kontrfaktycznego tam, gdzie jest to możliwe, oraz ocenianie spójności sygnałów przed skalowaniem."
  },
  {
    "term": "zespół wsparcia",
    "definition": "Zespół odpowiedzialny za utrzymanie normalnego działania, obsługę wniosków od użytkowników oraz rozwiązywanie incydentów i problemów związanych z określonymi produktami, usługami lub innymi elementami konfiguracji."
  },
  {
    "term": "zgłoszenie",
    "definition": "Interakcja (na przykład rozmowa telefoniczna) z service desk. Zgłoszenie może skutkować zarejestrowaniem incydentu lub wniosku o usługę."
  },
  {
    "term": "zgodność",
    "definition": "Działanie oraz rezultat zapewniające, że standard lub zestaw wytycznych jest przestrzegany, lub że stosowane są właściwe i spójne zasady rachunkowości lub inne praktyki."
  },
  {
    "term": "zintegrowane projektowanie doświadczeń",
    "definition": "Projekt, który uwzględnia zarówno interakcje funkcjonalne, jak i relacyjne."
  },
  {
    "term": "zmiana",
    "definition": "Dodanie, zmodyfikowanie lub usunięcie czegokolwiek, co mogłoby mieć bezpośredni lub pośredni wpływ na produkty i usługi."
  },
  {
    "term": "zmiana pilna",
    "definition": "Zmiana, którą należy wprowadzić jak najszybciej."
  },
  {
    "term": "zmiana standardowa",
    "definition": "Preautoryzowana zmiana niskiego ryzyka, dobrze zrozumiana i w pełni udokumentowana, którą można wdrożyć bez konieczności dodatkowej autoryzacji."
  },
  {
    "term": "znany błąd",
    "definition": "Problem, który został przeanalizowany, ale nie został rozwiązany."
  },
  {
    "term": "zobowiązanie OCR (Outcome, Cost, Risk)",
    "definition": "Wspólne zobowiązania dotyczące rezultatów, kosztów i ryzyka, a nie umowy SLA dotyczące podstawowych produktów i usług cyfrowych."
  },
  {
    "term": "zrównoważony rozwój",
    "definition": "Zapewnienie, że produkt lub usługa spełnia i będzie nadal spełniać wymagania dotyczące ochrony środowiska, postępu społecznego i wzrostu gospodarczego."
  },
  {
    "term": "zrównoważony wkład",
    "definition": "Potrzeba wykonania pracy, często w kontekście zatrudnienia, i często w napięciu z inną potrzebą – bezpiecznym dobrostanem."
  },
  {
    "term": "życzliwość",
    "definition": "Przekonanie, że jedna ze stron chce działać na korzyść drugiej strony i ma wobec niej pozytywne nastawienie wykraczające poza własny interes. Razem ze zdolnościami i integralnością stanowi główny element postrzeganej wiarygodności."
  }
];
