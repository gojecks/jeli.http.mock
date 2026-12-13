class REQUEST_NOT_FOUND {
    constructor(options) {
        this.url = options.url;
        this.status = 404;
        this.statusText = 'Not Found';
        this.method = options.type;
        this.timestamp = +new Date;
    }
}