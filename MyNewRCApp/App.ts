import {
    IAppAccessors,
    IConfigurationExtend,
    ILogger,
    IHttp,
    IRead,
    IModify,
    IPersistence,
} from '@rocket.chat/apps-engine/definition/accessors';
import { App } from '@rocket.chat/apps-engine/definition/App';
import { IAppInfo } from '@rocket.chat/apps-engine/definition/metadata';
import { IPostMessageSent, IMessage } from '@rocket.chat/apps-engine/definition/messages';

export class HelloWorldApp extends App implements IPostMessageSent {
    constructor(info: IAppInfo, logger: ILogger, accessors: IAppAccessors) {
        super(info, logger, accessors);
    }

    /**
     * This hook is triggered after a message is sent.
     * If the message is 'hello', the app responds with 'Hello World!'.
     */
    public async executePostMessageSent(
        message: IMessage,
        read: IRead,
        http: IHttp,
        persistence: IPersistence,
        modify: IModify,
    ): Promise<void> {
        const text = message.text ? message.text.toLowerCase() : '';

        if (text === 'hello') {
            const sender = await read.getUserReader().getById('rocket.cat'); // Default bot user
            const room = message.room;

            const messageStructure = modify.getCreator().startMessage();
            messageStructure
                .setRoom(room)
                .setText('Hello World from your Rocket.Chat App! 🚀');

            await modify.getCreator().finish(messageStructure);
        }
    }
}