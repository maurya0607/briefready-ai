import { useRef } from 'react';
import Button from './Button';

const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx', '.txt', '.md'];
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export default function FileUpload({
  selectedFile,
  onFileSelect,
  onFileClear,
  onError,
}) {
  const inputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));

    if (!hasAllowedExt) {
      onError?.('Unsupported file type. Please upload a PDF, DOCX, TXT, or MD file.');
      e.target.value = '';
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      onError?.('File exceeds the 10 MB size limit. Please choose a smaller document.');
      e.target.value = '';
      return;
    }

    onError?.('');

    const isPlainText = lowerName.endsWith('.txt') || lowerName.endsWith('.md');
    if (isPlainText) {
      const reader = new FileReader();
      reader.onload = () => {
        onFileSelect?.({
          file,
          name: file.name,
          size: file.size,
          extractedText: typeof reader.result === 'string' ? reader.result : '',
          isBinaryOnly: false,
        });
      };
      reader.onerror = () => {
        onError?.('Could not read the selected text file.');
      };
      reader.readAsText(file);
    } else {
      onFileSelect?.({
        file,
        name: file.name,
        size: file.size,
        extractedText: null,
        isBinaryOnly: true,
      });
    }
  };

  const handleClear = () => {
    if (inputRef.current) inputRef.current.value = '';
    onFileClear?.();
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx,.txt,.md"
        onChange={handleFileChange}
        aria-label="Upload project requirements document"
      />
      <Button
        type="button"
        variant="secondary"
        onClick={() => inputRef.current?.click()}
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          upload_file
        </span>
        <span>Upload document</span>
      </Button>

      {selectedFile ? (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint font-body text-label-md">
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            attach_file
          </span>
          <span className="max-w-[200px] truncate">{selectedFile.name}</span>
          <button
            type="button"
            onClick={handleClear}
            aria-label={`Remove ${selectedFile.name}`}
            className="inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-light-primary/15 ml-0.5"
          >
            <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
              close
            </span>
          </button>
        </span>
      ) : (
        <span className="font-body text-body-sm text-light-outline">
          PDF, DOCX, TXT, or MD up to 10 MB
        </span>
      )}
    </div>
  );
}
