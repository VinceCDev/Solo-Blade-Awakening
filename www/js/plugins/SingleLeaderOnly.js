/*:
 * @plugindesc Hides all followers. Only shows the party leader (e.g., Actor 001) on the map. Followers still function in battles/menus. 
 * @author You
 */

(function() {
  Game_Followers.prototype.visibleFollowers = function() {
    return [];
  };
})();
