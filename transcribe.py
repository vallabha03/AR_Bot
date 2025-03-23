# transcribe.py
import sys
import whisper

def transcribe(audio_path):
    model = whisper.load_model("base")  # Load the Whisper model
    result = model.transcribe(audio_path)  # Transcribe the audio file
    print(result["text"])  # Output transcription

if __name__ == "__main__":
    audio_path = sys.argv[1]  # Get audio file path from the command line
    transcribe(audio_path)
