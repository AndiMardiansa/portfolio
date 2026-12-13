/* Default theme follows the visitor's local time: light from 06:00 to
   17:59, dark the rest of the day. Set before the stylesheet loads so
   there is no flash of the wrong theme. The toggle can still override. */
(function(){var h=new Date().getHours();
 document.documentElement.setAttribute("data-theme",(h>=6&&h<18)?"light":"dark");})();
