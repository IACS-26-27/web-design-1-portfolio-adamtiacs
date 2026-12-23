// When you add a portfolio interaction, write a short comment explaining
// what a visitor does and what changes on the page.

// AI assistance: Copilot added yellow text highlighting and removal controls.
const mainContent = document.querySelector("main");

if (mainContent) {
  const highlightToolbar = document.createElement("div");
  highlightToolbar.className = "highlight-toolbar";
  highlightToolbar.setAttribute("aria-label", "Text highlighting controls");
  highlightToolbar.hidden = true;

  const highlightButton = document.createElement("button");
  highlightButton.type = "button";
  highlightButton.textContent = "Highlight";

  const unhighlightButton = document.createElement("button");
  unhighlightButton.type = "button";
  unhighlightButton.textContent = "Unhighlight";

  highlightToolbar.append(highlightButton, unhighlightButton);
  document.body.append(highlightToolbar);

  const hideToolbar = () => {
    highlightToolbar.hidden = true;
  };

  const positionToolbar = (range) => {
    const rect = range.getBoundingClientRect();
    const toolbarRect = highlightToolbar.getBoundingClientRect();
    const left = Math.min(
      window.innerWidth - toolbarRect.width - 8,
      Math.max(8, rect.left + window.scrollX)
    );
    const below = rect.bottom + window.scrollY + 8;
    const top = below + toolbarRect.height > window.innerHeight + window.scrollY
      ? rect.top + window.scrollY - toolbarRect.height - 8
      : below;

    highlightToolbar.style.left = `${left}px`;
    highlightToolbar.style.top = `${Math.max(8, top)}px`;
  };

  const showToolbarForSelection = () => {
    const selection = window.getSelection();

    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      hideToolbar();
      return;
    }

    const range = selection.getRangeAt(0);
    if (!mainContent.contains(range.commonAncestorContainer)) {
      hideToolbar();
      return;
    }

    highlightToolbar.hidden = false;
    positionToolbar(range);
  };

  document.addEventListener("selectionchange", showToolbarForSelection);
  document.addEventListener("mouseup", () => {
    window.requestAnimationFrame(showToolbarForSelection);
  });
  document.addEventListener("touchend", () => {
    window.requestAnimationFrame(showToolbarForSelection);
  });

  highlightButton.addEventListener("mousedown", (event) => event.preventDefault());
  unhighlightButton.addEventListener("mousedown", (event) => event.preventDefault());

  highlightButton.addEventListener("click", () => {
    const selection = window.getSelection();

    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      return;
    }

    const range = selection.getRangeAt(0);
    if (!mainContent.contains(range.commonAncestorContainer)) {
      return;
    }

    try {
      const selectedText = range.extractContents();
      const newMark = document.createElement("mark");
      newMark.className = "reader-highlight";
      newMark.append(selectedText);
      range.insertNode(newMark);
    } catch {
      return;
    }

    selection.removeAllRanges();
    hideToolbar();
  });

  unhighlightButton.addEventListener("click", () => {
    const selection = window.getSelection();

    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      return;
    }

    const range = selection.getRangeAt(0);
    if (!mainContent.contains(range.commonAncestorContainer)) {
      return;
    }

    [...mainContent.querySelectorAll("mark.reader-highlight")].forEach((mark) => {
      if (!range.intersectsNode(mark)) {
        return;
      }

      const markRange = document.createRange();
      markRange.selectNodeContents(mark);

      const startPosition = markRange.comparePoint(
        range.startContainer,
        range.startOffset
      );
      const endPosition = markRange.comparePoint(
        range.endContainer,
        range.endOffset
      );

      if (startPosition > 0 || endPosition < 0) {
        return;
      }

      const intersectionStart = startPosition === 0
        ? { container: range.startContainer, offset: range.startOffset }
        : { container: markRange.startContainer, offset: markRange.startOffset };
      const intersectionEnd = endPosition === 0
        ? { container: range.endContainer, offset: range.endOffset }
        : { container: markRange.endContainer, offset: markRange.endOffset };

      const beforeRange = document.createRange();
      beforeRange.setStart(markRange.startContainer, markRange.startOffset);
      beforeRange.setEnd(intersectionStart.container, intersectionStart.offset);

      const middleRange = document.createRange();
      middleRange.setStart(intersectionStart.container, intersectionStart.offset);
      middleRange.setEnd(intersectionEnd.container, intersectionEnd.offset);

      const afterRange = document.createRange();
      afterRange.setStart(intersectionEnd.container, intersectionEnd.offset);
      afterRange.setEnd(markRange.endContainer, markRange.endOffset);

      const replacement = document.createDocumentFragment();

      if (!beforeRange.collapsed) {
        const beforeMark = document.createElement("mark");
        beforeMark.className = "reader-highlight";
        beforeMark.append(beforeRange.cloneContents());
        replacement.append(beforeMark);
      }

      if (!middleRange.collapsed) {
        replacement.append(middleRange.cloneContents());
      }

      if (!afterRange.collapsed) {
        const afterMark = document.createElement("mark");
        afterMark.className = "reader-highlight";
        afterMark.append(afterRange.cloneContents());
        replacement.append(afterMark);
      }

      mark.replaceWith(replacement);
    });

    selection.removeAllRanges();
    hideToolbar();
  });
}
