let time = 1000;

let enemy_property = {
    count_frame: 2,
    select_frame: 0,
    animation: null
}


let cat_img = new Image();
cat_img.src = "assets/img/cat.png";
let cat_property = {
    count_frame: 3,
    select_frame: 0,
    animation: null
};

let player_property = {
    count_frame: 6,
    select_frame: 0,
    animation: null
}

let fire = new Image();
fire.src = "assets/img/map/fire.png";
let fire_property = {
    count_frame: 3,
    select_frame: 0,
    animation: null
}


let dot_img = new Image();
dot_img.src = "assets/img/map/dot_anim.png";
let dot_property = {
    count_frame: 2,
    select_frame: 0,
    animation: null
}

let exit_img = new Image();
exit_img.src = "assets/img/map/exit_anim.png";
let exit_property = {
    count_frame: 2,
    select_frame: 0,
    animation: null
}

function drawAnimate(img, count_frame, select_frame, position) {
    context.drawImage(
      img,
      (select_frame * img.width) / count_frame, //начало картинки по x
      0, //начало картинки по y
      img.width / count_frame, //ширина 1 картинки
      img.height, //высота 1 картинки
      position.x, //начало отрисовки по x
      position.y, //начало отрисовки по y
      size, //конец отрисовки по x
      size //конец отрисовки по y
    );
  }

function animationInterval(property) {
    property.animation = setInterval(function () {
        property.select_frame++;
        if (property.select_frame == property.count_frame)
            property.select_frame = 0;
    }, time / property.count_frame);
}

function renderAnimation(property, nameItem) {
    for (let item = 0; item < map.length; item++) {
        if (map[item].type != null) {
            if (map[item].type.name == nameItem) {
                drawAnimate(map[item].type.img, property.count_frame, property.select_frame, { x: map[item].x, y: map[item].y });
            }
        }
    }
}