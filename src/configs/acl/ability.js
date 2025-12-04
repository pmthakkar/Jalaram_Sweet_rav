import { Ability } from '@casl/ability'
import { initialAbility } from './initialAbility'

// Get user ability from localStorage
const userData = JSON.parse(localStorage.getItem('userData'))
const existingAbility = userData?.ability || initialAbility

export default new Ability(existingAbility)
