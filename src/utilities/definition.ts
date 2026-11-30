
import { GlobalModule } from '../modules/global';
import { BehaviorsModule } from '../modules/behaviors';
import { CharTalkModule } from '../modules/char_talk';
import { ProfilesModule } from '../modules/profiles';
import { CommandsModule } from '../modules/commands';
import { AnimatronikkaModule } from '../modules/animatronikka';

export const MSG_TIMER = {
	CHANGELOG: 30,
	INFO: 15,
	COMMANDS: 20
};

export const CMD_BCR = 'bcr';
export const CMD_TOGGLE = 'toggle';
export const CMD_CHANGELOG = 'changelog';
export const CMD_VERSION = 'version';
export const CMD_DEBUG_DATA = 'debug-data';

export enum HookPriority {
	Observe = 0,
	AddBehavior = 1,
	ModifyBehavior = 5,
	OverrideBehavior = 10,
	Top = 100
}

export enum ModuleCategory {
	Core = -1,
	Global = 0,
	Responses = 1,
	Profiles = 2,
	CharTalk = 3
}

declare module 'bc-deeplib/deeplib' {
	interface ModulesList { 
		GlobalModule: GlobalModule;
		BehaviorsModule: BehaviorsModule;
		ProfilesModule: ProfilesModule;
		CharTalkModule: CharTalkModule;
		CommandsModule: CommandsModule;
		AnimatronikkaModule: AnimatronikkaModule;
	}
}