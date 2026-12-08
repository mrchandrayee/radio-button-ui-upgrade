# Radio Button UI Upgrade

Runnable reconstruction of the supplied 10.4-second screen recording.

## Run locally
No framework, dependency install or build step required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## UI recreated from the video
- Heading: RADIO BUTTON UI UPGRADE — HTML | CSS.
- Basic Radio Button: Monthly and Yearly options.
- Premium Radio Button: Monthly / Pay every month and Yearly / Save 20% annually.
- Monthly is initially selected in both groups.
- Premium selected state uses blue border, pale blue gradient and soft blue shadow.
- Custom radio circle has blue border, outer glow and animated inner dot.
- Hover state highlights the option.
- Keyboard accessible native radio inputs and visible focus state.
- Responsive layout.

## Legible HTML extracted from the screen
```html
<div class="radio">
  <input type="radio" id="monthly"
    name="plan" checked>
  <label for="monthly">
    <div class="circle"></div>
    <div class="text">...</div>
  </label>
</div>

<div class="radio">
  <input type="radio" id="yearly"
    name="plan">
  <label for="yearly">
    <div class="circle"></div>
    <div class="text">...</div>
  </label>
</div>
```

## Legible CSS extracted from the screen
```css
.radio input:checked + label {
  border-color: #2563eb;
  background:
    linear-gradient(#fafcff,#f2f7ff);
  box-shadow:
    0 12px 28px rgba(37,99,235,.14);
}
.radio input:checked + label .circle {
  border-color: #2563eb;
  box-shadow: 0 0 0 6px
    rgba(37,99,235,.12);
}
.radio input:checked + label .circle::after {
  transform:
    translate(-50%,-50%) scale(1);
}
.radio label:hover {
  border-color: #2563eb;
  background: #f8fbff;
}
```

The source panels are small, so not every original line is legible. This is a complete functional reconstruction based on the visible screen and readable code snippets, not a byte-for-byte copy of unseen original source. No billing/payment backend is connected.
