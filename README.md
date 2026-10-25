# Calcolatore Costi Stampa 3D 🖨️💰

Applicazione desktop per macOS che calcola i costi e tiene traccia delle vendite e delle stampe 3D. È interamente **offline** e progettata per calcolare con precisione i costi di produzione.

L'applicazione presenta un design moderno in stile industriale **Giallo & Nero**, grafici SVG interattivi, gestione avanzata dell'inventario delle bobine, storicizzazione dei progetti con link e foto caricate con compressione automatica client-side.

---

## 📁 Struttura delle Cartelle

Il progetto è organizzato in modo pulito e modulare:

```text
Programma 3D cost/
├── app.py                # File di avvio del backend Python (wrapper pywebview nativo)
├── build_app.sh          # Script Bash per automatizzare la compilazione (.app)
├── README.md             # Questa guida all'uso e sviluppo
│
├── src/                  # Sorgenti dell'interfaccia utente (Frontend)
│   ├── index.html        # Struttura semantica HTML5 e layout dell'app
│   ├── styles.css        # Stili premium ad alto contrasto (Giallo/Nero & Glassmorphism)
│   └── app.js            # Logica dei calcoli, gestione del database locale e Canvas
│
├── resources/            # Risorse statiche esterne dell'applicazione
│   └── icon.icns         # Icona nativa macOS dell'applicazione a varie risoluzioni
│
├── build/                # File temporanei generati durante il processo di build (autogenerati)
├── dist/                 # Contiene l'applicazione finale compilata (autogenerata)
│   └── CalcolatoreStampa3D.app   # Eseguibile macOS pronto all'uso
└── .venv/                # Ambiente virtuale Python con le dipendenze (autogenerato)
```

---

## ✨ Funzionalità Principali

1. **Calcolo Costo di Produzione in Tempo Reale**:
   - **Costo Materiale**: Calcolo basato sul peso esatto del modello rispetto alla bobina selezionata.
   - **Ammortamento Hardware**: Ripartisce proporzionalmente il costo d'acquisto della stampante per le ore di funzionamento (es. Stampante da 500€ ammortizzata su 5000 ore utili = €0.10/ora).
   - **Consumo Elettrico**: Calcolo dei kWh consumati in base alla potenza media della stampante (W) e alla tariffa energetica dell'utente (€/kWh).

2. **Fattore di Ricarico Personalizzabile**:
   - Calcola al volo il prezzo di vendita consigliato applicando un moltiplicatore (es. 3.0x) configurabile tramite uno slider interattivo.

3. **Magazzino Bobine (Multi-Spool Inventory)**:
   - Un database locale per registrare i tuoi filamenti (Marca, Materiale/Colore, Peso in grammi, Costo in euro, Link per il riacquisto).
   - Le bobine registrate appaiono all'istante nel calcolatore principale per essere selezionate rapidamente.

4. **Caricamento Foto con Compressione Canvas**:
   - Consente di caricare una foto del progetto finito.
   - L'immagine viene automaticamente compressa a max 300px tramite Canvas HTML5 locale (peso finale di circa 15-30KB) per non saturare lo storage e consentire il funzionamento al 100% offline.

5. **Storico & Statistiche Avanzate**:
   - Salva i progetti completati con data e ora nel database locale.
   - La tabella mostra la miniatura dell'immagine con effetto **hover zoom** fluido (l'immagine si ingrandisce al passaggio del cursore).
   - Cliccando sulle icone di collegamento, apri direttamente i link del modello (Thingiverse/Printables) o i link per ricomprare il filamento.
   - Barra di ricerca istantanea e ordinamento per data, costo e nome.
   - Pannello statistiche con totale ore stampate, ricavo stimato e usura stampante.

---

## 🧮 Modello Matematico dei Costi

Il costo di produzione complessivo è dato da:

$$\text{Costo Totale} = \text{Costo Materiale} + \text{Costo Hardware} + \text{Costo Energia}$$

Dove:
- **Costo Materiale**: $\frac{\text{Peso Modello (g)}}{\text{Peso Bobina (g)}} \times \text{Costo Bobina (€)}$
- **Costo Hardware**: $\frac{\text{Costo Stampante (€)}}{\text{Vita Utile Stimata (ore)}} \times \text{Tempo Stampa (ore)}$
- **Costo Energia**: $\frac{\text{Potenza Stampante (W)}}{1000} \times \text{Tempo Stampa (ore)} \times \text{Costo Energia (€/kWh)}$

---

## 🚀 Istruzioni per l'Avvio (macOS)

### Come utente (Eseguibile Pronto)
1. Vai nella cartella `dist/`.
2. Fai doppio clic su `CalcolatoreStampa3D.app` per avviare il programma.
3. Se desideri, puoi trascinarlo nella cartella **Applicazioni** del Finder.

---

## 🛠️ Istruzioni per lo Sviluppo (Developer Guide)

L'applicazione è sviluppata in HTML5, CSS3, JavaScript moderni e un wrapper Python (`pywebview`) compilato tramite `PyInstaller`.

### 1. Requisiti di sistema
- macOS (testato su architetture Apple Silicon M1/M2/M3 e Intel)
- Python 3.10 o superiore

### 2. Avviare in Modalità Sviluppo (Senza Compilare)
Se desideri apportare modifiche e testarle rapidamente in tempo reale:

```bash
# Entra nella cartella di progetto
cd "Programma 3D cost"

# Crea ed attiva l'ambiente virtuale
python3 -m venv .venv
source .venv/bin/activate

# Installa le dipendenze di sviluppo
pip install pywebview pyinstaller

# Avvia l'applicazione
python3 app.py
```

### 3. Ricompilare l'Applicazione (.app)
Per aggiornare il pacchetto nativo `.app` in `/dist/` con le tue modifiche, esegui semplicemente lo script di build fornito:

```bash
./build_app.sh
```

Lo script si occuperà di aggiornare le dipendenze, includere la cartella `src`, configurare l'icona da `resources/icon.icns` e ricreare il pacchetto sovrascrivendo i file precedenti senza interruzioni.

---

## 🛡️ Licenza e Sicurezza Dati
L'applicazione è interamente **offline**. Tutti i dati (bobine, progetti, vendite e impostazioni) sono memorizzati in un database locale SQLite sul tuo computer:
- **macOS**: `~/Library/Application Support/CalcolatoreStampa3D/database.db`
- **Windows**: `%APPDATA%/CalcolatoreStampa3D/database.db`

Nel tab **Impostazioni** sono disponibili i pulsanti per **Esportare** e **Importare** l'intero database in formato JSON, garantendo la portabilità dei dati.
