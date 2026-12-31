# Latest models first

The model picker shows two groups: **Latest** (the newest Claude model of each family, then the Strata models) and
**Legacy** (everything else). Where Anthropic's provider offers Claude, its models are the Latest ones and a proxy's
copies are Legacy. A new Claude version moves up by itself.

It replaces the `ModelPicker` component, so `model-picker.tsx` and the files it imports are copies of the providers
plugin's (Pi Roam 1.12): upstream changes to the picker need copying over. The command menu's "Change model…" is
unchanged.

## Install

**Add plugin** on the Plugins page, or:

```sh
pi-roam plugin install git:github.com/markdlabrecque/pi-latest-models
```

## Develop

```sh
npm install --ignore-scripts
npm run check
npm test
```

## License

MIT. The picker code is copied from [Pi Roam](https://github.com/earendil-works/pi) (MIT, Earendil Inc.).
