let bookmarks = [];

const mainSection = document.querySelector("#main-section");
const bookmarkListSection = document.querySelector("#bookmark-list-section");
const formSection = document.querySelector("#form-section");
const addBookmarkbtn = document.querySelector("#add-bookmark-button");
const categoryName = document.querySelector(".category-name");
const categoryDropdown = document.querySelector("#category-dropdown");
const closeFormbtn = document.querySelector("#close-form-button");
const addBookmarkbtnform = document.querySelector("#add-bookmark-button-form");
const nameInput = document.querySelector("#name");
const categoryInput = document.querySelector("#category");
const urlInput = document.querySelector("#url");
const viewCategorybtn = document.querySelector("#view-category-button");
const categoryList = document.querySelector("#category-list");
const closeBtn = document.querySelector("#close-list-button");
const bookmarkList = document.querySelector("#bookmark-list-section");
const deleteBtn = document.querySelector("#delete-bookmark-button");

const getBookmarks = () => {
  const stored = localStorage.getItem("bookmarks");
  try {
    const parsed = JSON.parse(stored);
    if (
      Array.isArray(parsed) &&
      parsed.every(
        b => b && typeof b === "object" &&
             "name" in b && "category" in b && "url" in b
      )
    ) {
      return parsed;
    }
  } catch (e) {
  }
  return [];
};


function displayOrCloseForm() {
  mainSection.classList.toggle("hidden");
  formSection.classList.toggle("hidden");
}

addBookmarkbtn.addEventListener("click", () => {
  categoryName.innerText = categoryDropdown.value;
  displayOrCloseForm();
});

closeFormbtn.addEventListener("click", () => {
  displayOrCloseForm();
});

addBookmarkbtnform.addEventListener("click", () => {
  const bookmarks = getBookmarks(); 

  let bookmark = {
    name: nameInput.value,
    category: categoryDropdown.value,
    url: urlInput.value
  };

  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  nameInput.value = "";
  urlInput.value = "";
  displayOrCloseForm();
});

function displayOrHideCategory(){ 
  mainSection.classList.toggle("hidden");
  bookmarkListSection.classList.toggle("hidden");
}

viewCategorybtn.addEventListener("click", () => {
  categoryName.innerText = categoryDropdown.value;
  const data = getBookmarks();
  let flag = false;
  let html = ""; 

  data.forEach((bookmark) => {
    if (bookmark.category === categoryDropdown.value) {
      flag = true;
      html += `
          <input type="radio" id="${bookmark.name}" value="${bookmark.name}" name="bookmrk">
          <label for="${bookmark.name}">
            <a href="${bookmark.url}" target="_blank">${bookmark.name}</a>
          </label>`;
    }
  });

  if (flag == false) {
    categoryList.innerHTML = `<p>No Bookmarks Found</p>`;
  } else {
    categoryList.innerHTML = html;
  }

  displayOrHideCategory();
});

closeBtn.addEventListener("click",()=>{displayOrHideCategory()
})

deleteBtn.addEventListener("click",()=>{

  const selected = document.querySelector('input[name="bookmrk"]:checked');
  if (!selected) return; 

  const data = getBookmarks();

  const index = data.findIndex(
    (bookmrk) =>
      bookmrk.name === selected.value &&
      bookmrk.category === categoryDropdown.value
  );

  if (index !== -1) {
    data.splice(index, 1);
    localStorage.setItem("bookmarks", JSON.stringify(data));
  }

  viewCategorybtn.click();
});
