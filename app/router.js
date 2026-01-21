import EmberRouter from '@ember/routing/router';
import config from 'my-app-3-23-0/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function() {
});
