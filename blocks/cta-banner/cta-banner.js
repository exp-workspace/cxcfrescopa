export default function decorate(block) {
  const [headingRow, ctaRow] = [...block.children];
  const heading = headingRow?.firstElementChild;
  const ctaCell = ctaRow?.firstElementChild;
  const link = ctaCell?.querySelector('a');
  if (link) link.classList.add('button');

  const content = document.createElement('div');
  content.className = 'cta-banner-content';
  if (heading) content.append(heading);
  if (ctaCell) content.append(ctaCell);

  const wrapper = document.createElement('div');
  wrapper.className = 'cta-banner-inner';
  wrapper.append(content);

  block.textContent = '';
  block.append(wrapper);
}
