app.config(function ($translateProvider) {
			  $translateProvider.translations('ko', {
			        MENUNM:'안전',
				    TITLE: 'Hello', 
				    BUTTON_LANG_KO: '한국어',
				    BUTTON_LANG_EN: '영어',
				    BUTTON_LANG_DE: '독일어',
	/*			    img01: '<img  class="left_img" src="../../resources/img/sub/06/06_01.jpg" alt="this img caption" />'
								+ '<img class="right_img" src="../../resources/img/sub/06/06_02.jpg" alt="this img caption" />'
								+ '<figcaption class="img_caption">Autonomous Emergency Braking & Front Collision Warning System</figcaption>',*/
					img02: '../../resources/img/sub/06/06_02_03.jpg'
			  });
			  $translateProvider.preferredLanguage('en');
});