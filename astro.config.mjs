// The FilierAI documentation on the MrBogomips site platform. The URL, base path, languages, mark and inks come
// from the site's entry ("filierai") in the registry of sites of @mrbogomips/seo; the site adds its title,
// sidebar and edit link. The sidebar follows docs/design/site-structure.md: a group enters it with its first page.
import { defineSiteConfig } from "@mrbogomips/theme";

const PLUGIN_URL = "https://github.com/MrBogomips/filierai";
const SITE_REPO_URL = "https://github.com/MrBogomips/filierai-docs";

/** A sidebar entry: the English label, the Italian one, the page's slug. */
const page = (label, it, slug) => ({ label, translations: { it }, slug });

export default defineSiteConfig("filierai", {
  zoomImages: true,
  valueProposition: {
    en: "agentic coding you can see, steer and speed up",
    it: "coding agentico da vedere, guidare e accelerare",
  },
  // The header's links: a section enters the row with its first page.
  navigation: {
    en: [
      { label: "Concepts", path: "concepts/why/" },
      { label: "Manual", path: "manual/install/" },
      { label: "Reference", path: "reference/cli/" },
    ],
    it: [
      { label: "Concetti", path: "concepts/why/" },
      { label: "Manuale", path: "manual/install/" },
      { label: "Riferimento", path: "reference/cli/" },
    ],
  },
  starlight: {
    title: "FilierAI",
    social: [{ icon: "github", label: "GitHub", href: PLUGIN_URL }],
    editLink: { baseUrl: `${SITE_REPO_URL}/edit/main/` },
    sidebar: [
      page("Overview", "Panoramica", ""),
      {
        label: "Concepts",
        translations: { it: "Concetti" },
        items: [
          page("Why a harness", "Perché un harness", "concepts/why"),
          page("The quality cycle", "Il ciclo della qualità", "concepts/quality-cycle"),
          page("Who decides", "Chi decide", "concepts/who-decides"),
          page("The suite", "La suite", "concepts/suite"),
          page("Glossary", "Glossario", "concepts/glossary"),
        ],
      },
      {
        label: "Reference cases",
        translations: { it: "Casi di riferimento" },
        items: [page("V1 · Equipment register", "V1 · Registro strumenti", "cases/v1")],
      },
      {
        label: "Get started",
        translations: { it: "Per cominciare" },
        items: [
          page("Install", "Installazione", "manual/install"),
          page("Check the installation", "Verificare l'installazione", "manual/doctor"),
        ],
      },
      {
        label: "How-to guides",
        translations: { it: "Guide pratiche" },
        items: [
          page("Set up a project", "Configurare un progetto", "manual/setup"),
          page("Move a task along the line", "Portare un task sulla linea", "manual/line"),
          page("Close a change", "Chiudere una modifica", "manual/close"),
          page("Record frictions", "Registrare le frizioni", "manual/frictions"),
        ],
      },
      {
        label: "Reference",
        translations: { it: "Riferimento" },
        items: [
          page("The filierai command", "Il comando filierai", "reference/cli"),
          page("filierai project", "filierai project", "reference/cli/project"),
          page("filierai line", "filierai line", "reference/cli/line"),
          page("filierai doctor", "filierai doctor", "reference/cli/doctor"),
          page("The filierai/ folder", "La cartella filierai/", "reference/project-folder"),
          page("The line's configuration", "La configurazione della linea", "reference/line-configuration"),
          page("The domain plugins", "I plugin di dominio", "reference/plugins"),
        ],
      },
    ],
  },
});
