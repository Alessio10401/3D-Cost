#!/bin/bash

# Exit immediately if any command exits with a non-zero status
set -e

echo "============================================="
echo "  AVVIO COMPILAZIONE: Calcolatore Stampa 3D"
echo "============================================="

# Get the script directory
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$DIR"

# 1. Setup virtual environment
if [ ! -d ".venv" ]; then
    echo "--> Creazione dell'ambiente virtuale Python (.venv)..."
    python3 -m venv .venv
else
    echo "--> Ambiente virtuale esistente trovato."
fi

# Activate virtual environment
source .venv/bin/activate

# Upgrade pip
echo "--> Aggiornamento pip..."
pip install --upgrade pip

# 2. Install dependencies
echo "--> Installazione delle dipendenze (pywebview, pyinstaller)..."
pip install pywebview pyinstaller

# 3. Compile the application
# --windowed / -w: Creates a macOS windowed (.app) application, suppressing console windows
# --add-data: Bundles static HTML/CSS/JS files inside the executable
# --clean: Cleans PyInstaller cache before building
echo "--> Compilazione dell'applicazione nativa per macOS..."
pyinstaller --clean \
            --noconfirm \
            --noconsole \
            --windowed \
            --name "CalcolatoreStampa3D" \
            --icon "resources/icon.icns" \
            --add-data "src/index.html:src" \
            --add-data "src/styles.css:src" \
            --add-data "src/app.js:src" \
            app.py

echo "============================================="
echo "  COMPILAZIONE COMPLETATA CON SUCCESSO!"
echo "============================================="
echo "L'applicazione macOS compilata si trova in:"
echo "👉 $DIR/dist/CalcolatoreStampa3D.app"
echo ""
echo "Puoi avviarla direttamente trascinandola nella cartella Applicazioni"
echo "o facendo doppio clic su di essa da Finder."
echo "============================================="
