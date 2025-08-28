$(function () {
  const $michael = $("#michael-content");
  const $tony = $("#tony-content");
  const $john = $("#john-content");
  const $hanna = $("#hanna-content");

  $("#michael-corleone").on("click", showMichael);

  $("#tony-montana").on("click", function () {
    hideAll();
    $tony.show();
  });

  $("#theDevilsAdvocate").on("click", function () {
    hideAll();
    $john.show();
  });

  $("#heat").on("click", function () {
    hideAll();
    $hanna.show();
  });

  function hideAll() {
    $michael.hide();
    $tony.hide();
    $john.hide();
    $hanna.hide();
  }

  function showMichael() {
    hideAll();
    $michael.show();
  }

  showMichael();
});
