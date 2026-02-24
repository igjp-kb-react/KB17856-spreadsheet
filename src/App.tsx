import { IgrSpreadsheet } from "@infragistics/igniteui-react-spreadsheet";
import { SpreadsheetLocaleJa } from "@infragistics/igniteui-react-spreadsheet";
import { Localization } from "@infragistics/igniteui-react-core";

export const App = () => {
  Localization.register("spreadsheet", new SpreadsheetLocaleJa());
  return (
    <div style={{ maxWidth: 600, padding: 24, margin: "auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <IgrSpreadsheet width="600px" height="400px" />
    </div>
  );
};
