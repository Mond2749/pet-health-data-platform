function showImage(files) {
console.log(files[0]);
renderFile(files[0]);
//    files = [...files];

//      let img = uploadFile.getElementsById("imgDiv");
//      console.log("div 찾음");
//      img.src = reader.result;
//      img.style.background-color = "red";

  function renderFile(file) {

  let reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onloadend = function () {
  var img_div = document.getElementById('imgDiv');
    console.log("dev 찾음", img_div);
    console.log("reader.result : ", reader.result)
  img_div.src = reader.result;
  console.log('실행완료')
  }
  }


//    var img_div = document.getElementById('imgDiv');
//    console.log("div 찾음")
//    img_div.style.background-image = "red";
//    img_div.style.visibility = "hidden";
}


//function getImageFiles(e) {
//console.log('getImageFiles')
//  const files = e.currentTarget.files;
//  console.log(typeof files, files);
//}
//function UploadFile(uploadInputId, fileListId) {
//  let uploadInput = document.getElementById(uploadInputId);
////  let fileList = document.getElementById(fileListId);
//
////  function preventDefaults(e) {
////    e.preventDefault();
////    e.stopPropagation();
////  }
////
//  function handleFiles(files) {
//    console.log(files);
////    renderFile(file);
//    files = [...files];
////     files.forEach(uploadFile);
//    files.forEach(previewFile);
//  }
//
//  function previewFile(file) {
//    console.log(file);
//    renderFile(file);
//  }
//
//  function renderFile(file) {
//    let reader = new FileReader();
//    reader.readAsDataURL(file);
//    reader.onloadend = function () {
//      let img = uploadFile.getElementsById("imgDiv");
////      img.src = reader.result;
//      img.style.background-color = "red";
//    };
//  }
//
//
//  return {
//    handleFiles
//  };
//}

//const uploadFile = new UploadFile("formFile", "files");