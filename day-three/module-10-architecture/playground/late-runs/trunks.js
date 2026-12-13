// Night trunks. jQuery 1.7.2 (March 2012). .live() and $.browser do not exist in current jQuery.
// Open index.html. To play: change the 15, or a row in the table.

function minutes(clock) {
  var parts = clock.split(':');
  return parts[0] * 60 + parts[1] * 1;
}

function paint() {
  var lateOnly = $('#late-only').is(':checked');
  $('#runs tbody tr').each(function () {
    var cells = $(this).children();
    var over = minutes($(cells[3]).text()) - minutes($(cells[2]).text());
    $(cells[4]).text(over);
    if (lateOnly && !(over > 15)) {
      $(this).hide();
    } else {
      $(this).show();
    }
  });
}

$(document).ready(function () {
  var label = 'not MSIE';
  if ($.browser && $.browser.msie) {
    label = 'MSIE ' + $.browser.version;
  }
  $('#browser').text('jQuery ' + $.fn.jquery + ', browser flag: ' + label);
  $('#late-only').live('click', paint);
  paint();
});
