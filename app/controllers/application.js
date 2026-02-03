import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

export default class ApplicationController extends Controller {
  @tracked isChildMounted = true;
  @tracked someValue = 'initial';

  @action
  toggleChild() {
    this.isChildMounted = !this.isChildMounted;
  }
}