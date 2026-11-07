import { library } from '@fortawesome/fontawesome-svg-core'
import {
  faCircle,
  faAngleUp,
  faEnvelope,
  faPhone,
  faExclamationTriangle,
  faMoon,
  faUser,
  faQuoteLeft,
  faLock,
  faSearch,
  faBlog,
  faStore,
  faSpa,
  faGem,
  faBuilding,
  faCalendar,
  faCamera,
  faPalette,
  faUtensils,
  faHotel,
  faMusic,
  faSpinner,
  faTrashAlt,
  faCheck
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon, FontAwesomeLayers } from '@fortawesome/vue-fontawesome'
import type { App } from 'vue'

export default {
  install: (app: App) => {
    library.add(
      faCircle,
      faAngleUp,
      faEnvelope,
      faPhone,
      faExclamationTriangle,
      faMoon,
      faUser,
      faLock,
      faQuoteLeft,
      faSearch,
      faBlog,
      faStore,
      faSpa,
      faGem,
      faBuilding,
      faCalendar,
      faCamera,
      faPalette,
      faUtensils,
      faHotel,
      faMusic,
      faSpinner,
      faTrashAlt,
      faCheck
    )

    app.component('font-awesome-icon', FontAwesomeIcon)
    app.component('font-awesome-layers', FontAwesomeLayers)
  }
}
