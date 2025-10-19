let list_blocks = document.querySelector(".blocks"); //инициализируем 
let direction_enemy;

let star_count = 0;
let exit_count = 0;
let player_count = 0;

function edit() {
  viewElement(list_blocks);

  hub_elements_to_hide.forEach((element) => {
    hideElement(element);
  });

  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  player.level = 0;
  genMap();
  render();
}

const blocks = document.querySelector(".blocks");
let type_block;

function selectBlock(event) {
  let img = event.target;
  for (let i = 0; i < images.length; i++) {
    images[i].style.background = "none";
  }
  img.style.background = "rgb(115, 80, 146)";

  type_block = img.getAttribute("alt");
}

canvas.addEventListener("mousedown", function (event) {
  const mouseX = event.offsetX;
  const mouseY = event.offsetY;

  let result = map.find(
    (item) =>
      item.x <= mouseX &&
      item.x + size >= mouseX &&
      item.y <= mouseY &&
      item.y + size >= mouseY
  );

  switch (type_block) {
    case "numberBoxB1":
      result.type = {
        name: "wall",
        img: numberBoxB1_img,
        param: "numberBoxB1_img",
      };
      break;

    case "numberBoxB2":
      result.type = {
        name: "wall",
        img: numberBoxB2_img,
        param: "numberBoxB2_img",
      };
      break;

    case "numberBoxB3":
      result.type = {
        name: "wall",
        img: numberBoxB3_img,
        param: "numberBoxB3_img",
      };
      break;

    case "numberBoxB4":
      result.type = {
        name: "wall",
        img: numberBoxB4_img,
        param: "numberBoxB4_img",
      };
      break;

    case "numberBoxB5":
      result.type = {
        name: "wall",
        img: numberBoxB5_img,
        param: "numberBoxB5_img",
      };
      break;

    case "numberBoxB6":
      result.type = {
        name: "wall",
        img: numberBoxB6_img,
        param: "numberBoxB6_img",
      };
      break;

    case "numberBoxB7":
      result.type = {
        name: "wall",
        img: numberBoxB7_img,
        param: "numberBoxB7_img",
      };
      break;

    case "numberBoxB8":
      result.type = {
        name: "wall",
        img: numberBoxB8_img,
        param: "numberBoxB8_img",
      };
      break;

    case "numberBoxB9":
      result.type = {
        name: "wall",
        img: numberBoxB9_img,
        param: "numberBoxB9_img",
      };
      break;

    case "numberBoxB10":
      result.type = {
        name: "wall",
        img: numberBoxB10_img,
        param: "numberBoxB10_img",
      };
      break;

    case "numberBoxB11":
      result.type = {
        name: "wall",
        img: numberBoxB11_img,
        param: "numberBoxB11_img",
      };
      break;

    case "numberBoxB12":
      result.type = {
        name: "wall",
        img: numberBoxB12_img,
        param: "numberBoxB12_img",
      };
      break;

    case "numberBoxB13":
      result.type = {
        name: "wall",
        img: numberBoxB13_img,
        param: "numberBoxB13_img",
      };
      break;

    case "numberBoxB14":
      result.type = {
        name: "wall",
        img: numberBoxB14_img,
        param: "numberBoxB14_img",
      };
      break;

    case "numberBoxC1":
      result.type = {
        name: "wall",
        img: numberBoxC1_img,
        param: "numberBoxC1_img",
      };
      break;

    case "numberBoxC2":
      result.type = {
        name: "wall",
        img: numberBoxC2_img,
        param: "numberBoxC2_img",
      };
      break;

    case "numberBoxC3":
      result.type = {
        name: "wall",
        img: numberBoxC3_img,
        param: "numberBoxC3_img",
      };
      break;

    case "numberBoxC4":
      result.type = {
        name: "wall",
        img: numberBoxC4_img,
        param: "numberBoxC4_img",
      };
      break;

    case "coin":
      result.type = { name: "coin", img: coin_img, param: "coin_img" };
      break;

    case "star":
      if (star_count < 3) {
        result.type = {
          name: "star",
          img: icon_star_img,
          param: "icon_star_img",
        };

        star_count++;
      } else {
        alert("Больше 3 звезд низя!");
      }

      break;

    case "exit":
      result.type = { name: "exit", img: exit_img, param: "exit_img" };
      break;

    case "thunder":
      result.type = {
        name: "thunder",
        img: icon_thunder_img,
        param: "icon_thunder_img",
      };
      break;

    case "player":
      player_count++;
      if (player_count != 1) {
        alert("Мультиплеер не завезли ещё, куда второго игрока тыкаешь?");
      } else {
        result.type = { name: "player", img: player_img };
      }
      break;

    case "dot":
      result.type = { name: "dot", img: dot_img, param: "dot_img" };
      break;

    case "empty":
      if (result.type != null) {
        if (result.type.name == "player") {
          player_count = 0;
        }
        if (result.type.name == "star") {
          star_count--;
        }
      }
      result.type = null;
      break;

    case "spikes":
      result.type = { name: "spikes", img: spikes_img, param: "spikes_img" };
      break;

    case "spikes_angle_bottom_left":
      result.type = {
        name: "spikes",
        img: spikes_angle_bottom_left_img,
        param: "spikes_angle_bottom_left_img",
      };
      break;

    case "spikes_angle_bottom_right":
      result.type = {
        name: "spikes",
        img: spikes_angle_bottom_right_img,
        param: "spikes_angle_bottom_right_img",
      };
      break;

    case "spikes_angle_top_left":
      result.type = {
        name: "spikes",
        img: spikes_angle_top_left_img,
        param: "spikes_angle_top_left_img",
      };
      break;

    case "spikes_angle_top_right":
      result.type = {
        name: "spikes",
        img: spikes_angle_top_right_img,
        param: "spikes_angle_top_right_img",
      };
      break;

    case "spikes_bottom":
      result.type = {
        name: "spikes",
        img: spikes_bottom_img,
        param: "spikes_bottom_img",
      };
      break;

    case "spikes_left":
      result.type = {
        name: "spikes",
        img: spikes_left_img,
        param: "spikes_left_img",
      };
      break;

    case "spikes_right":
      result.type = {
        name: "spikes",
        img: spikes_right_img,
        param: "spikes_right_img",
      };
      break;

    case "spikes_top":
      result.type = {
        name: "spikes",
        img: spikes_top_img,
        param: "spikes_top_img",
      };
      break;

    case "hspikes":
      result.type = {
        name: "hspikes",
        img: hspikes_img,
        param: "hspikes_img",
      };
      break;

    case "enemy":
      result.type = {
        name: "spikes",
        img: enemy_img,
        param: "enemy_img",
      };

      direction_enemy = prompt(
        "По умолчанию враг двигается вертикально, напишите 1, чтобы враг двигался горизонтально"
      );
      break;

      case "cat":
        result.type = {
          name: "cat",
          img: cat_img,
          param: "cat_img",
        };
        break;
  }
});

function saveLevel() {
  let result = "";
  let hspikes_result = "";
  for (let i = 0; i < map.length; i++) {
    if (map[i].type != null) {
      if (map[i].type.name == "player") {
        result += `player.position.x = map[${i}].x;\n player.position.y = map[${i}].y;\n`;
      } else {
        if (map[i].type.img == enemy_img) {
          if (direction_enemy == "1") {
            result += `addEnemy(map[${i}].x, map[${i}].y, "right"); \n`;
          } else {
            result += `addEnemy(map[${i}].x, map[${i}].y, "down"); \n`;
          }
        } else {
          if (map[i].type.name == "hspikes") {
            hspikes_result += `view_spikes(${i}); \n`;
          } else {
            result += `map[${i}].type = {name:"${map[i].type.name}", img:${map[i].type.param}}; \n`;
          }
        }
      }
    }
  }
  console.log(result + "\n" + hspikes_result);
}

let images = blocks.querySelectorAll("img");

for (let i = 0; i < images.length; i++) {
  images[i].addEventListener("click", selectBlock);
}
