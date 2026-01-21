import Application from 'my-app-3-23-0/app';
import config from 'my-app-3-23-0/config/environment';
import { setApplication } from '@ember/test-helpers';
import { start } from 'ember-qunit';

setApplication(Application.create(config.APP));

start();
