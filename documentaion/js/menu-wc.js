'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">nest_intro documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AppModule-45e0be9b6f080aa237b6fb484ed57822aa8e3c3c9298f99bb7e7ea4c86674831f20e225195c2c51677bd2363c7a06e25b2c0d8d5f58e5e3cd22161a521b551a7"' : 'data-bs-target="#xs-controllers-links-module-AppModule-45e0be9b6f080aa237b6fb484ed57822aa8e3c3c9298f99bb7e7ea4c86674831f20e225195c2c51677bd2363c7a06e25b2c0d8d5f58e5e3cd22161a521b551a7"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AppModule-45e0be9b6f080aa237b6fb484ed57822aa8e3c3c9298f99bb7e7ea4c86674831f20e225195c2c51677bd2363c7a06e25b2c0d8d5f58e5e3cd22161a521b551a7"' :
                                            'id="xs-controllers-links-module-AppModule-45e0be9b6f080aa237b6fb484ed57822aa8e3c3c9298f99bb7e7ea4c86674831f20e225195c2c51677bd2363c7a06e25b2c0d8d5f58e5e3cd22161a521b551a7"' }>
                                            <li class="link">
                                                <a href="controllers/AppController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-45e0be9b6f080aa237b6fb484ed57822aa8e3c3c9298f99bb7e7ea4c86674831f20e225195c2c51677bd2363c7a06e25b2c0d8d5f58e5e3cd22161a521b551a7"' : 'data-bs-target="#xs-injectables-links-module-AppModule-45e0be9b6f080aa237b6fb484ed57822aa8e3c3c9298f99bb7e7ea4c86674831f20e225195c2c51677bd2363c7a06e25b2c0d8d5f58e5e3cd22161a521b551a7"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-45e0be9b6f080aa237b6fb484ed57822aa8e3c3c9298f99bb7e7ea4c86674831f20e225195c2c51677bd2363c7a06e25b2c0d8d5f58e5e3cd22161a521b551a7"' :
                                        'id="xs-injectables-links-module-AppModule-45e0be9b6f080aa237b6fb484ed57822aa8e3c3c9298f99bb7e7ea4c86674831f20e225195c2c51677bd2363c7a06e25b2c0d8d5f58e5e3cd22161a521b551a7"' }>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthModule.html" data-type="entity-link" >AuthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthModule-08b8be1867f4db9e32a845d27bd235925460440c2798684455459a0ec179f9e08a864d561be29edb7b5e8cdd8b67175a763d0dea487552848e8a0fc9aad55d03"' : 'data-bs-target="#xs-controllers-links-module-AuthModule-08b8be1867f4db9e32a845d27bd235925460440c2798684455459a0ec179f9e08a864d561be29edb7b5e8cdd8b67175a763d0dea487552848e8a0fc9aad55d03"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthModule-08b8be1867f4db9e32a845d27bd235925460440c2798684455459a0ec179f9e08a864d561be29edb7b5e8cdd8b67175a763d0dea487552848e8a0fc9aad55d03"' :
                                            'id="xs-controllers-links-module-AuthModule-08b8be1867f4db9e32a845d27bd235925460440c2798684455459a0ec179f9e08a864d561be29edb7b5e8cdd8b67175a763d0dea487552848e8a0fc9aad55d03"' }>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthModule-08b8be1867f4db9e32a845d27bd235925460440c2798684455459a0ec179f9e08a864d561be29edb7b5e8cdd8b67175a763d0dea487552848e8a0fc9aad55d03"' : 'data-bs-target="#xs-injectables-links-module-AuthModule-08b8be1867f4db9e32a845d27bd235925460440c2798684455459a0ec179f9e08a864d561be29edb7b5e8cdd8b67175a763d0dea487552848e8a0fc9aad55d03"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthModule-08b8be1867f4db9e32a845d27bd235925460440c2798684455459a0ec179f9e08a864d561be29edb7b5e8cdd8b67175a763d0dea487552848e8a0fc9aad55d03"' :
                                        'id="xs-injectables-links-module-AuthModule-08b8be1867f4db9e32a845d27bd235925460440c2798684455459a0ec179f9e08a864d561be29edb7b5e8cdd8b67175a763d0dea487552848e8a0fc9aad55d03"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/PostsModule.html" data-type="entity-link" >PostsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-PostsModule-5441f355011a818a52fd4fef41f479f5b5b50c807e264fe96acd4098bf2763c57b55440f5a0607079d88b8421b8a0c555013a57e281d93849e87cb21bfca18fe"' : 'data-bs-target="#xs-controllers-links-module-PostsModule-5441f355011a818a52fd4fef41f479f5b5b50c807e264fe96acd4098bf2763c57b55440f5a0607079d88b8421b8a0c555013a57e281d93849e87cb21bfca18fe"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-PostsModule-5441f355011a818a52fd4fef41f479f5b5b50c807e264fe96acd4098bf2763c57b55440f5a0607079d88b8421b8a0c555013a57e281d93849e87cb21bfca18fe"' :
                                            'id="xs-controllers-links-module-PostsModule-5441f355011a818a52fd4fef41f479f5b5b50c807e264fe96acd4098bf2763c57b55440f5a0607079d88b8421b8a0c555013a57e281d93849e87cb21bfca18fe"' }>
                                            <li class="link">
                                                <a href="controllers/PostsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PostsModule-5441f355011a818a52fd4fef41f479f5b5b50c807e264fe96acd4098bf2763c57b55440f5a0607079d88b8421b8a0c555013a57e281d93849e87cb21bfca18fe"' : 'data-bs-target="#xs-injectables-links-module-PostsModule-5441f355011a818a52fd4fef41f479f5b5b50c807e264fe96acd4098bf2763c57b55440f5a0607079d88b8421b8a0c555013a57e281d93849e87cb21bfca18fe"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PostsModule-5441f355011a818a52fd4fef41f479f5b5b50c807e264fe96acd4098bf2763c57b55440f5a0607079d88b8421b8a0c555013a57e281d93849e87cb21bfca18fe"' :
                                        'id="xs-injectables-links-module-PostsModule-5441f355011a818a52fd4fef41f479f5b5b50c807e264fe96acd4098bf2763c57b55440f5a0607079d88b8421b8a0c555013a57e281d93849e87cb21bfca18fe"' }>
                                        <li class="link">
                                            <a href="injectables/PostsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UserModule.html" data-type="entity-link" >UserModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UserModule-ec1a169cf16da62b31814db02dc8f2528daf57d3e84d8cc2c09932f567a41d68075fa19eece568bd97db3e018de724ed9749115c362eff905afa001446a9f324"' : 'data-bs-target="#xs-controllers-links-module-UserModule-ec1a169cf16da62b31814db02dc8f2528daf57d3e84d8cc2c09932f567a41d68075fa19eece568bd97db3e018de724ed9749115c362eff905afa001446a9f324"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UserModule-ec1a169cf16da62b31814db02dc8f2528daf57d3e84d8cc2c09932f567a41d68075fa19eece568bd97db3e018de724ed9749115c362eff905afa001446a9f324"' :
                                            'id="xs-controllers-links-module-UserModule-ec1a169cf16da62b31814db02dc8f2528daf57d3e84d8cc2c09932f567a41d68075fa19eece568bd97db3e018de724ed9749115c362eff905afa001446a9f324"' }>
                                            <li class="link">
                                                <a href="controllers/UsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UserModule-ec1a169cf16da62b31814db02dc8f2528daf57d3e84d8cc2c09932f567a41d68075fa19eece568bd97db3e018de724ed9749115c362eff905afa001446a9f324"' : 'data-bs-target="#xs-injectables-links-module-UserModule-ec1a169cf16da62b31814db02dc8f2528daf57d3e84d8cc2c09932f567a41d68075fa19eece568bd97db3e018de724ed9749115c362eff905afa001446a9f324"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UserModule-ec1a169cf16da62b31814db02dc8f2528daf57d3e84d8cc2c09932f567a41d68075fa19eece568bd97db3e018de724ed9749115c362eff905afa001446a9f324"' :
                                        'id="xs-injectables-links-module-UserModule-ec1a169cf16da62b31814db02dc8f2528daf57d3e84d8cc2c09932f567a41d68075fa19eece568bd97db3e018de724ed9749115c362eff905afa001446a9f324"' }>
                                        <li class="link">
                                            <a href="injectables/UserService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UserService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/CreatePostDto.html" data-type="entity-link" >CreatePostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/GetUserDto.html" data-type="entity-link" >GetUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/MetaDataDto.html" data-type="entity-link" >MetaDataDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PatchUserDto.html" data-type="entity-link" >PatchUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdatePostDto.html" data-type="entity-link" >UpdatePostDto</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});