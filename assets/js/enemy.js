let enemies = [];

function addEnemy(x, y, direction) {
  enemies.push({
    position: { x: x, y: y },
    direction: direction,
    img: new Image(),
    speed: 2,
    time_speed: 5,
    move: null,
  });

  enemies[enemies.length - 1].img.src = "assets/img/enemy/enemy_anim.png";
}

function renderEnemy() {
  enemies.forEach((enemy) => {
    drawAnimate(
      enemy.img,
      enemy_property.count_frame,
      enemy_property.select_frame,
      enemy.position
    );
  });
}

function moveEnemies() {
  enemies.forEach((enemy) => {
    switch (enemy.direction) {
      case "up":
        enemy.position.y -= enemy.speed;
        break;

      case "down":
        enemy.position.y += enemy.speed;
        break;

      case "left":
        enemy.position.x -= enemy.speed;
        break;
      case "right":
        enemy.position.x += enemy.speed;
        break;
    }

    let result = map.find(
      (item) =>
        item.y < enemy.position.y + size &&
        item.y + size > enemy.position.y &&
        item.x + size > enemy.position.x &&
        item.x < enemy.position.x + size
    );

    if (
      enemy.position.y < player.position.y + size &&
      enemy.position.y + size > player.position.y &&
      enemy.position.x + size > player.position.x &&
      enemy.position.x < player.position.x + size
    ) {
      gameOver();
    }

    if (result.type != null) {
      // console.log(result)

      if (result.type.name == "wall" || result.type.name == "spikes") {
        switch (enemy.direction) {
          case "up":
            enemy.direction = "down";
            enemy.position.y = result.y + size;
            break;
          case "down":
            enemy.direction = "up";
            enemy.position.y = result.y - size;
            break;
          case "left":
            enemy.direction = "right";
            enemy.position.x = result.x + size;
            break;
          case "right":
            enemy.direction = "left";
            enemy.position.x = result.x - size;
            break;

          default:
            break;
        }
      }
    }
  });
}

setInterval(moveEnemies, 50);
