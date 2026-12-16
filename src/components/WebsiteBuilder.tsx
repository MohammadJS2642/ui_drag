import { useEffect, useRef, useState } from 'react';
import grapesjs, { type Editor } from 'grapesjs';
import blocksBasic from 'grapesjs-blocks-basic';
import pluginForms from 'grapesjs-plugin-forms';
import {
  Blocks,
  Check,
  Code2,
  Copy,
  Download,
  Eye,
  LayoutTemplate,
  Layers,
  Monitor,
  Paintbrush,
  Redo2,
  SlidersHorizontal,
  Smartphone,
  SquareDashedBottom,
  Tablet,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';
import { registerCustomBlocks } from '../builder/customBlocks';
import { styleManagerSectors } from '../builder/styleConfig';
import { pageTemplates, type PageTemplate } from '../builder/templates';

type LeftTab = 'blocks' | 'layers';
type RightTab = 'styles' | 'traits';
type DeviceType = 'Desktop' | 'Tablet' | 'Mobile';

export default function WebsiteBuilder() {
  const editorRef = useRef<Editor | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [leftTab, setLeftTab] = useState<LeftTab>('blocks');
  const [rightTab, setRightTab] = useState<RightTab>('styles');
  const [device, setDevice] = useState<DeviceType>('Desktop');
  const [canvasDir, setCanvasDir] = useState<'rtl' | 'ltr'>('rtl');
  const [isPreview, setIsPreview] = useState(false);
  const [showBorders, setShowBorders] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  const [templatesModalOpen, setTemplatesModalOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportedHtml, setExportedHtml] = useState('');
  const [exportedCss, setExportedCss] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!containerRef.current || editorRef.current) return;

    const editor = grapesjs.init({
      container: containerRef.current,
      height: '100%',
      width: 'auto',
      fromElement: false,
      storageManager: {
        type: 'local',
        autosave: true,
        autoload: true,
        stepsBeforeSave: 1,
        options: {
          local: { key: 'gjs-persian-builder-v1' },
        },
      },
      deviceManager: {
        devices: [
          { name: 'Desktop', width: '' },
          { name: 'Tablet', width: '768px', widthMedia: '992px' },
          { name: 'Mobile', width: '375px', widthMedia: '480px' },
        ],
      },
      blockManager: {
        appendTo: '#blocks-container',
      },
      layerManager: {
        appendTo: '#layers-container',
      },
      styleManager: {
        appendTo: '#styles-container',
        sectors: styleManagerSectors as never,
      },
      traitManager: {
        appendTo: '#traits-container',
      },
      selectorManager: {
        appendTo: '#styles-container',
      },
      panels: {
        defaults: [],
      },
      plugins: [blocksBasic, pluginForms],
      pluginsOpts: {
        [blocksBasic as unknown as string]: {
          flexGrid: true,
          category: 'ساختار و پایه',
        },
        [pluginForms as unknown as string]: {
          category: 'فرم‌ها',
        },
      },
      canvas: {
        styles: [
          'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap',
        ],
      },
    });

    registerCustomBlocks(editor);

    // Load default template if storage is empty
    editor.on('load', () => {
      const body = editor.Canvas.getBody();
      if (body) {
        body.setAttribute('dir', 'rtl');
        body.style.fontFamily = "'Vazirmatn', sans-serif";
        body.style.margin = '0';
      }

      const currentHtml = editor.getHtml().trim();
      if (!currentHtml || currentHtml === '<body></body>') {
        editor.setComponents(pageTemplates[0].html);
      }

      editor.Commands.run('sw-visibility');
    });

    // Auto-switch to Style Manager when a component is selected
    editor.on('component:selected', () => {
      setRightTab('styles');
    });

    editor.on('storage:end:store', () => {
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 1800);
    });

    editorRef.current = editor;

    return () => {
      editor.destroy();
      editorRef.current = null;
    };
  }, []);

  const handleDeviceChange = (nextDevice: DeviceType) => {
    setDevice(nextDevice);
    editorRef.current?.setDevice(nextDevice);
  };

  const handleToggleDir = () => {
    const next = canvasDir === 'rtl' ? 'ltr' : 'rtl';
    setCanvasDir(next);
    const body = editorRef.current?.Canvas.getBody();
    if (body) {
      body.setAttribute('dir', next);
    }
  };

  const handleToggleBorders = () => {
    const editor = editorRef.current;
    if (!editor) return;
    if (showBorders) {
      editor.Commands.stop('sw-visibility');
    } else {
      editor.Commands.run('sw-visibility');
    }
    setShowBorders(!showBorders);
  };

  const handleTogglePreview = () => {
    const editor = editorRef.current;
    if (!editor) return;
    if (isPreview) {
      editor.Commands.stop('preview');
    } else {
      editor.Commands.run('preview');
    }
    setIsPreview(!isPreview);
  };

  const handleUndo = () => {
    editorRef.current?.UndoManager.undo();
  };

  const handleRedo = () => {
    editorRef.current?.UndoManager.redo();
  };

  const handleClearCanvas = () => {
    const editor = editorRef.current;
    if (!editor) return;
    if (window.confirm('آیا مطمئن هستید که می‌خواهید کل صفحه را پاک کنید؟')) {
      editor.DomComponents.clear();
      editor.CssComposer.clear();
    }
  };

  const handleSelectTemplate = (template: PageTemplate) => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.DomComponents.clear();
    editor.CssComposer.clear();
    editor.setComponents(template.html);
    setTemplatesModalOpen(false);
  };

  const buildFullHtmlDocument = (html: string, css: string, dir: 'rtl' | 'ltr') => {
    return `<!doctype html>
<html lang="${dir === 'rtl' ? 'fa' : 'en'}" dir="${dir}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>وب‌سایت من</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: 'Vazirmatn', sans-serif; }
${css}
  </style>
</head>
<body>
${html}
</body>
</html>`;
  };

  const handleOpenExport = () => {
    const editor = editorRef.current;
    if (!editor) return;
    setExportedHtml(editor.getHtml());
    setExportedCss(editor.getCss() || '');
    setCopied(false);
    setExportModalOpen(true);
  };

  const handleCopyFullCode = async () => {
    const full = buildFullHtmlDocument(exportedHtml, exportedCss, canvasDir);
    await navigator.clipboard.writeText(full);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadHtml = () => {
    const full = buildFullHtmlDocument(exportedHtml, exportedCss, canvasDir);
    const blob = new Blob([full], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-website.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="builder-shell">
      {/* Top Toolbar */}
      <header className="builder-topbar">
        <div className="topbar-group">
          <div className="brand-badge">
            <div className="brand-icon">
              <Blocks size={17} />
            </div>
            <span>سایت‌ساز بصری</span>
          </div>

          <button
            type="button"
            className="tb-btn"
            onClick={() => setTemplatesModalOpen(true)}
            title="انتخاب قالب آماده"
          >
            <LayoutTemplate size={16} />
            <span>قالب‌ها</span>
          </button>

          <div className="tb-divider" />

          <button type="button" className="tb-btn" onClick={handleUndo} title="بازگشت (Undo)">
            <Undo2 size={16} />
          </button>
          <button type="button" className="tb-btn" onClick={handleRedo} title="جلو (Redo)">
            <Redo2 size={16} />
          </button>

          {savedNotice && (
            <span className="save-toast">
              <Check size={14} />
              ذخیره شد
            </span>
          )}
        </div>

        {/* Responsive Device Switcher */}
        <div className="topbar-group">
          <div className="device-pill" role="group" aria-label="تغییر سایز نمایش">
            <button
              type="button"
              className={`tb-btn ${device === 'Desktop' ? 'active' : ''}`}
              onClick={() => handleDeviceChange('Desktop')}
              title="نمایش دسکتاپ"
            >
              <Monitor size={16} />
              <span>دسکتاپ</span>
            </button>
            <button
              type="button"
              className={`tb-btn ${device === 'Tablet' ? 'active' : ''}`}
              onClick={() => handleDeviceChange('Tablet')}
              title="نمایش تبلت"
            >
              <Tablet size={16} />
              <span>تبلت</span>
            </button>
            <button
              type="button"
              className={`tb-btn ${device === 'Mobile' ? 'active' : ''}`}
              onClick={() => handleDeviceChange('Mobile')}
              title="نمایش موبایل"
            >
              <Smartphone size={16} />
              <span>موبایل</span>
            </button>
          </div>

          <button
            type="button"
            className={`tb-btn ${canvasDir === 'rtl' ? 'active' : ''}`}
            onClick={handleToggleDir}
            title="تغییر جهت صفحه (RTL / LTR)"
          >
            <span>{canvasDir.toUpperCase()}</span>
          </button>
        </div>

        {/* Right Actions */}
        <div className="topbar-group">
          <button
            type="button"
            className={`tb-btn ${showBorders ? 'active' : ''}`}
            onClick={handleToggleBorders}
            title="نمایش خطوط راهنمای المان‌ها"
          >
            <SquareDashedBottom size={16} />
          </button>

          <button
            type="button"
            className={`tb-btn ${isPreview ? 'active' : ''}`}
            onClick={handleTogglePreview}
            title="پیش‌نمایش زنده"
          >
            <Eye size={16} />
            <span>پیش‌نمایش</span>
          </button>

          <button
            type="button"
            className="tb-btn danger"
            onClick={handleClearCanvas}
            title="پاک کردن کل صفحه"
          >
            <Trash2 size={16} />
          </button>

          <button type="button" className="tb-btn primary" onClick={handleOpenExport}>
            <Code2 size={16} />
            <span>دریافت خروجی</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="builder-body">
        {/* Left Sidebar: Blocks & Layers */}
        <aside className="sidebar-panel sidebar-left" style={{ display: isPreview ? 'none' : 'flex' }}>
          <div className="sidebar-tabs">
            <button
              type="button"
              className={`sidebar-tab ${leftTab === 'blocks' ? 'active' : ''}`}
              onClick={() => setLeftTab('blocks')}
            >
              <Blocks size={15} />
              <span>المان‌ها</span>
            </button>
            <button
              type="button"
              className={`sidebar-tab ${leftTab === 'layers' ? 'active' : ''}`}
              onClick={() => setLeftTab('layers')}
            >
              <Layers size={15} />
              <span>لایه‌ها</span>
            </button>
          </div>

          <div className="sidebar-content">
            <div id="blocks-container" style={{ display: leftTab === 'blocks' ? 'block' : 'none' }} />
            <div id="layers-container" style={{ display: leftTab === 'layers' ? 'block' : 'none' }} />
          </div>
        </aside>

        {/* Center Canvas */}
        <main className="canvas-wrapper">
          <div ref={containerRef} id="gjs" />
        </main>

        {/* Right Sidebar: Styles & Traits */}
        <aside className="sidebar-panel sidebar-right" style={{ display: isPreview ? 'none' : 'flex' }}>
          <div className="sidebar-tabs">
            <button
              type="button"
              className={`sidebar-tab ${rightTab === 'styles' ? 'active' : ''}`}
              onClick={() => setRightTab('styles')}
            >
              <Paintbrush size={15} />
              <span>ظاهر و استایل</span>
            </button>
            <button
              type="button"
              className={`sidebar-tab ${rightTab === 'traits' ? 'active' : ''}`}
              onClick={() => setRightTab('traits')}
            >
              <SlidersHorizontal size={15} />
              <span>تنظیمات المان</span>
            </button>
          </div>

          <div className="sidebar-content">
            <div id="styles-container" style={{ display: rightTab === 'styles' ? 'block' : 'none' }} />
            <div id="traits-container" style={{ display: rightTab === 'traits' ? 'block' : 'none' }} />
          </div>
        </aside>
      </div>

      {/* Templates Modal */}
      {templatesModalOpen && (
        <div className="modal-backdrop" onClick={() => setTemplatesModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>انتخاب قالب آماده</h3>
              <button type="button" className="tb-btn" onClick={() => setTemplatesModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <div className="templates-grid">
                {pageTemplates.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    className="template-card"
                    onClick={() => handleSelectTemplate(tpl)}
                  >
                    <div className="template-card-title">{tpl.title}</div>
                    <div className="template-card-desc">{tpl.description}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {exportModalOpen && (
        <div className="modal-backdrop" onClick={() => setExportModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>خروجی HTML و CSS سایت</h3>
              <button type="button" className="tb-btn" onClick={() => setExportModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>کد HTML:</div>
                <pre className="code-block">{exportedHtml}</pre>
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>کد CSS:</div>
                <pre className="code-block">{exportedCss || '/* استایلی ثبت نشده است */'}</pre>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="tb-btn" onClick={handleCopyFullCode}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'کپی شد!' : 'کپی فایل کامل HTML'}</span>
              </button>
              <button type="button" className="tb-btn primary" onClick={handleDownloadHtml}>
                <Download size={16} />
                <span>دانلود فایل HTML</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
