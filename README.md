



### Basics

- Components
- Template syntax
- Reactivity (`ref`, `reactive`, `computed`)
- Props and events
- TypeScript


## Resources

- [Vue documentation](https://vuejs.org/guide/introduction.html)

## Run the Dragon Ball Scouter

```sh
npm install     # first time only
npm run dev     # then open the address it prints
npm run build   # type check and build
npm test        # run the tests
```

### The `<fighter-card>` widget

```sh
npm run build:widget   # creates dist-widget/fighter-card.js
```

Then open [embed.html](embed.html). On your own page:

```html
<script src="fighter-card.js"></script>
<fighter-card fighter-id="1"></fighter-card>
<script>
  document.addEventListener('fighter-select', (event) => console.log(event.detail))
</script>
```