app.config(function ($translateProvider) {
		$translateProvider.translations('en', {
		    MENUNM:'Safety', 
		    TITLE: 'Hello', 
		    BUTTON_LANG_KO: 'korean',
		    BUTTON_LANG_EN: 'english',
		    BUTTON_LANG_DE: 'german',
/*		    img01: '<img  class="left_img" src="../../resources/img/sub/06/06_02_04.jpg" alt="this img caption" />'
				+ '<img class="right_img" src="../../resources/img/sub/06/06_02.jpg" alt="this img caption" />'
				+ '<figcaption class="img_caption">Autonomous Emergency Braking & Front Collision Warning System</figcaption>',*/
			img02: '../../resources/img/sub/06/06_17.jpg'
	  });
		$translateProvider.preferredLanguage('en');
});