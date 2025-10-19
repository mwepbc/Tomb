let player = {
  position: { x: 0, y: 0 },
  speed: 5,
  img: new Image(),
  direction: "",
  move: null,
  time_speed: 5,
  coin_count: 0,
  level: 0,
  star_count: 0,
};
player.img.src = "assets/img/player/player_anim.png";

function collision() {
  let result = map.find(
    (item) =>
      item.x < player.position.x + size && //убрать равно
      item.x + size > player.position.x &&
      item.y < player.position.y + size &&
      item.y + size > player.position.y
  );

  console.log(result);

  if (result.type != null) {
    console.log(result.type.name);
    switch (result.type.name) {
      case "coin":
        player.coin_count++;
        updateText();
        result.type = null;
        break;

      case "wall":
        let old_direction = player.direction;
        player.direction = "";
        clearInterval(player.move);
        player.move = null;

        switch (old_direction) {
          case "up":
            player.position.y = result.y + size;
            break;
          case "down":
            player.position.y = result.y - size;
            break;
          case "left":
            player.position.x = result.x + size;
            break;
          case "right":
            player.position.x = result.x - size;
            break;
        }
        break;

      case "exit":
        player.level++;

        gameOver();
        break;

      case "star":
        player.star_count++;
        updateText();
        result.type = null;

        break;

      case "dot":
        result.type = null;
        break;

      case "thunder":
        boost_timer(icon_thunder_img, 3);

        player.speed += 10;

        setTimeout(() => {
          player.speed -= 10;
        }, 3000);

        result.type = null;

        break;

      case "spikes":
        gameOver();
        break;

      case "hidden1":
        setTimeout(function () {
          result.type = { name: "spikes", img: h_spikes_right_img };
        }, 500);

        setTimeout(function () {
          result.type = {name: "hidden1", img: empty_img};
        }, 2000);

        break;

        case "hidden2":
        setTimeout(function () {
          result.type = { name: "spikes", img: h_spikes_left_img };
        }, 500);

        setTimeout(function () {
          result.type = {name: "hidden2", img: empty_img};
        }, 2000);
        
        break;

        case "hidden3":
        setTimeout(function () {
          result.type = { name: "spikes", img: h_spikes_top_img };
        }, 500);

        setTimeout(function () {
          result.type = {name: "hidden3", img: empty_img};
        }, 2000);

        break;

        case "hidden4":
        setTimeout(function () {
          result.type = { name: "spikes", img: h_spikes_bottom_img };
        }, 500);

        setTimeout(function () {
          result.type = {name: "hidden4", img: empty_img};
        }, 2000);

        break;

    }

    // let check_space = [result.x + 24, result.x - 24, result.y + 1, result.y -1];
    // check_space.forEach(element => {
    //   if(element.type == "hspikes"){
    //     setTimeout(function(){
    //       result.type == "spikes";

    //     }, 2000);
    //   }
    // });

  }


}

document.addEventListener("keydown", function (event) {
  switch (event.keyCode) {
    case 87: //w
      if (player.move == null) {
        player.direction = "up";
        player.move = setInterval(move, player.time_speed);
        player.img.src = "assets/img/player/player_anim_top.png";
      }

      break;

    case 83: //s
      if (player.move == null) {
        player.direction = "down";
        player.move = setInterval(move, player.time_speed);
        player.img.src = "assets/img/player/player_anim.png";
      }
      break;

    case 65: //a
      if (player.move == null) {
        player.direction = "left";
        player.move = setInterval(move, player.time_speed);
        player.img.src = "assets/img/player/player_anim_left.png";
      }
      break;

    case 68: //d
      if (player.move == null) {
        player.direction = "right";
        player.move = setInterval(move, player.time_speed);
        player.img.src = "assets/img/player/player_anim_right.png";
      }
      break;
  }
});

function move() {
  switch (player.direction) {
    case "up":
      if (player.position.y > 0) {

        player.position.y -= player.speed;
      } else {
        player.direction = "";
        clearInterval(player.move);
        player.move = null;
      }
      break;
    case "down":
      if (player.position.y + size < canvas.height) {
        player.position.y += player.speed;
      } else {

        player.direction = "";
        clearInterval(player.move);
        player.move = null;
      }
      break;
    case "left":
      if (player.position.x > 0) {
        player.position.x -= player.speed;
      } else {

        player.direction = "";
        clearInterval(player.move);
        player.move = null;
      }
      break;
    case "right":
      if (player.position.x + size < canvas.width) {
        player.position.x += player.speed;
      } else {

        player.direction = "";
        clearInterval(player.move);
        player.move = null;
      }
      break;
  }

  collision();
}
