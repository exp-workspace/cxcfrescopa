import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

function decorateTags(cell) {
  const text = cell.textContent.trim();
  cell.textContent = '';
  if (!text) return;
  const ul = document.createElement('ul');
  ul.className = 'tags';
  text.split(',').forEach((tag) => {
    const value = tag.trim();
    if (!value) return;
    const li = document.createElement('li');
    li.className = 'tag';
    li.textContent = value;
    ul.append(li);
  });
  cell.append(ul);
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div, i) => {
      if (i === 0 && div.querySelector('picture')) {
        div.className = 'article-card-image';
      } else if (i === 1) {
        div.className = 'article-card-tags';
        decorateTags(div);
      } else {
        div.className = 'article-card-body';
      }
    });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '600' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
  block.textContent = '';
  block.append(ul);
}
