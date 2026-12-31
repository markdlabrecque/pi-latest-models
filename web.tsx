// Replaces the model picker (the composer, the start screen, session defaults).

import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { Components, componentOf } from "@earendil-works/pi-roam/v1/web";
import { ModelPicker } from "@earendil-works/pi-roam/v1/web/providers";
import { messages } from "./messages.ts";
import { ModelPickerView } from "./model-picker.tsx";

export default defineFacet((_host, self) => {
	self.contribute(Components, [componentOf(ModelPicker, ModelPickerView, { replaces: true })]);
	self.contribute(Translations, messages.translations);
});
