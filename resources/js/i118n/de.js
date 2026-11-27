app.config(function ($translateProvider) {
	$translateProvider.translations('de', {
		MENUNM:'Safety',  
	    TITLE: 'Hallo', 
	    BUTTON_LANG_KO: 'korean',
	    BUTTON_LANG_EN: 'englisch',
	    BUTTON_LANG_DE: 'deutsch',
	/*	    img01: '<img  class="left_img" src="../../resources/img/sub/06/06_02_04.jpg" alt="this img caption" />'
				+ '<img class="right_img" src="../../resources/img/sub/06/06_02.jpg" alt="this img caption" />'
				+ '<figcaption class="img_caption">Autonomous Emergency Braking & Front Collision Warning System</figcaption>',*/
		img02: '../../resources/img/sub/06/06_15.jpg'
  });
	$translateProvider.preferredLanguage('en');
});	


