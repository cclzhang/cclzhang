

const mySite = {};

// ----------
mySite.$profilePic = $(".profilePic");
mySite.$leftBtn = $(".left");
mySite.$rightBtn = $(".right");
mySite.$projectBin = $(".projectBin");
mySite.$projectSlider = $(".projectSlider");
mySite.$body = $("body");
mySite.$imgBin = $(".imgBin");
mySite.$infoBin = $(".infoBin");
mySite.$skill = $(".skills li");
mySite.$label = $(".skills li p");
// ----------

mySite.findMinLeft = () => {
  let projectsVisible = mySite.$projectSlider.width() / mySite.$projectBin.width()
  let minLeft;
  if (projectsVisible > 3) {
    minLeft = -200;
  } else if (projectsVisible > 2) {
    minLeft = -400;
  } else {
    minLeft = -800;
  }
  return minLeft;
}

// slideshow left arrow
mySite.$leftBtn.on("click", () => {
  let minLeft = mySite.findMinLeft();
  if (x < minLeft) {
    x = minLeft;
  } else if (x < 0) {
    x += 100;
  } else {
    x = minLeft;
  }
  mySite.$projectBin.css("left", x + "%");
  mySite.$infoBin.css("bottom", "-50%");
  mySite.$imgBin.css("bottom", "0");
  mySite.$imgBin.css("transform", "rotateX(0)");
  mySite.$infoBin.css("transform", "rotateX(90deg)");
})

// slideshow right arrow
mySite.$rightBtn.on("click", () => {
  let minLeft = mySite.findMinLeft();
  if (x > minLeft) {
    x -= 100;
  } else {
    x = 0;
  }
  mySite.$projectBin.css("left", x + "%");
  mySite.$infoBin.css("bottom", "-50%");
  mySite.$imgBin.css("bottom", "0");
  mySite.$imgBin.css("transform", "rotateX(0)");
  mySite.$infoBin.css("transform", "rotateX(90deg)");
})

// fixing glitch on resize
$(window).on("resize", () => {
  let minLeft = mySite.findMinLeft();
  if (x < minLeft) {
    mySite.$projectBin.css("left", minLeft + "%");
    x = minLeft;
  }
});

// inverted mode
mySite.$profilePic.on("click", ()=>{
  mySite.$body.toggleClass("invert");
})

// animations on individual project clicks
mySite.$projectBin.on("click", function(){
  if ($(this).find(".infoBin").css("bottom").includes("-")) {
    // change other projects to normal
    mySite.$infoBin.css("bottom", "-50%");
    mySite.$imgBin.css("bottom", "0");
    mySite.$imgBin.css("transform", "rotateX(0)");
    mySite.$infoBin.css("transform", "rotateX(90deg)");
    // flip img to description
    $(this).find(".imgBin").css("bottom", "calc(50% - 30px)");
    $(this).find(".infoBin").css("bottom", "0");
    $(this).find(".imgBin").css("transform", "rotateX(90deg)");
    $(this).find(".infoBin").css("transform", "rotateX(0)");
  } else {
    // flip description back to img
    $(this).find(".infoBin").css("bottom", "-50%");
    $(this).find(".imgBin").css("bottom", "0");
    $(this).find(".imgBin").css("transform", "rotateX(0)");
    $(this).find(".infoBin").css("transform", "rotateX(90deg)");
  }
})

// play gif on hover
mySite.$imgBin.on("mouseenter", function(){
  const imgName = $(this).find("img").attr('src');
  const newImgName = imgName.replace("static.jpg", "moving.gif");
  $(this).find("img").attr('src', newImgName);
})

mySite.$imgBin.on("mouseleave", function () {
  const imgName = $(this).find("img").attr('src');
  const newImgName = imgName.replace("moving.gif", "static.jpg");
  $(this).find("img").attr('src', newImgName);
})

// skills click function
mySite.$skill.on("click", function(){
  $(this).find("p").addClass("active");
  console.log("hi");
})

mySite.init = ()=>{
  x = 0;
  val = 0;
}

$(()=>{
  mySite.init();
  console.log("working")
});