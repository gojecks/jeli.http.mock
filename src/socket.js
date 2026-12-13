
class _socket {
    constructor(socketId, emitter) {
        this.socket_events = {};
        this.id = socketId;
        this.emitter = (emitter || (() => {}));
    }
    /**
     * private API
     * @param {*} eData
     */
    _trigger(eData) {
        if (this.socket_events.hasOwnProperty(eData._eventId)) {
            this.socket_events[eData._eventId](eData);
        }
    }

    /**
     *
     * @param {*} eventId
     * @param {*} handler
     */
    on(eventId, handler) {
        this.socket_events[eventId] = handler;
        return this;
    }

    /**
     *
     * @param {*} eventId
     */
    off(eventId) {
        if (this.socket_events.hasOwnProperty(eventId)) {
            delete this.socket_events[eventId];
        }

        return this;
    }

    /**
     *
     * @param {*} eventId
     * @param {*} data
     */
    emit(eventId, data) {
        this.emitter(eventId, data);
        return this;
    }
    /**
     *
     * @param {*} eventId
     * @param {*} data
     */
    broadcast(eventId, data) {
        this.emitter(eventId, data);
        return this;
    }
}




/**
 * 
 * @param {*} server
 */
class JHttpSocket {
    constructor(server) {
        this.server = server;
        this.socketId = "sock_" + hashCode(+new Date);
    }

    /**
     *
     * @param {*} definition
     * @param {*} handler
     */
    connect(definition, handler) {
        var mainSocket = new _socket(this.socketId, (eventId, data) => {
            this.server.send({
                _eventId: eventId,
                _data: data
            });
        });
        this.server.listen(definition, mainSocket._trigger);
        handler(mainSocket);
    }

    disconnect() {
        this.server.send({
            _eventId: 'user.disconnected',
            _data: {
                id: this.socketId
            }
        });
        server.disconnect();
    };
}