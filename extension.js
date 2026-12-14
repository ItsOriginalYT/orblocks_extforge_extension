/*
   Created with ExtForge
   https://jwklong.github.io/extforge
*/
(async function(Scratch) {
    const variables = {};


    if (!Scratch.extensions.unsandboxed) {
        alert("This extension needs to be unsandboxed to run!")
        return
    }

    const ExtForge = {
        Broadcasts: new function() {
            this.raw_ = {};
            this.register = (name, blocks) => {
                this.raw_[name] = blocks;
            };
            this.execute = async (name) => {
                if (this.raw_[name]) {
                    await this.raw_[name]();
                };
            };
        },

        Variables: new function() {
            this.raw_ = {};
            this.set = (name, value) => {
                this.raw_[name] = value;
            };
            this.get = (name) => {
                return this.raw_[name] ?? null;
            }
        },

        Vector: class {
            constructor(x, y) {
                this.x = x;
                this.y = y;
            }

            static from(v) {
                if (v instanceof ExtForge.Vector) return v
                if (v instanceof Array) return new ExtForge.Vector(Number(v[0]), Number(v[1]))
                if (v instanceof Object) return new ExtForge.Vector(Number(v.x), Number(v.y))
                return new ExtForge.Vector()
            }

            add(v) {
                return new Vector(this.x + v.x, this.y + v.y);
            }

            set(x, y) {
                return new Vector(x ?? this.x, y ?? this.y)
            }
        },

        Utils: {
            setList: (list, index, value) => {
                [...list][index] = value;
                return list;
            },
            lists_foreach: {
                index: [0],
                value: [null],
                depth: 0
            },
            countString: (x, y) => {
                return y.length == 0 ? 0 : x.split(y).length - 1
            }
        }
    }

    class Extension {
        getInfo() {
            return {
                "id": "orblocks",
                "name": "OrBlocks",
                "color1": "#ffdd00",
                "blocks": [{
                    "opcode": "block_9dd51dacba5ca5de",
                    "text": "Run alert() with message [a1c7a4e9b7e1f5a4]",
                    "blockType": "command",
                    "arguments": {
                        "a1c7a4e9b7e1f5a4": {
                            "type": "string",
                            "defaultValue": "Hello, World!"
                        }
                    }
                }, {
                    "opcode": "block_38de65ccce3e294d",
                    "text": "Run prompt() with message [19cb42928f4a8749] and default value [be3d4409278f82eb]",
                    "blockType": "reporter",
                    "arguments": {
                        "19cb42928f4a8749": {
                            "type": "string",
                            "defaultValue": "Hello, World!"
                        },
                        "be3d4409278f82eb": {
                            "type": "string",
                            "defaultValue": "The quick brown fox jumps over the lazy dog."
                        }
                    }
                }, {
                    "opcode": "block_2dc151d7636be23e",
                    "text": "Project Control: Start",
                    "blockType": "command",
                    "arguments": {}
                }, {
                    "opcode": "block_e4f15c3c64a0135a",
                    "text": "Project Control: Stop",
                    "blockType": "command",
                    "arguments": {}
                }, {
                    "opcode": "block_86a86c9953bf6fac",
                    "text": "Project Control: is project still running?",
                    "blockType": "Boolean",
                    "arguments": {}
                }, {
                    "opcode": "block_29c588bb43d7fd5e",
                    "text": "JavaScript: eval [544566d598f7ad87]",
                    "blockType": "command",
                    "arguments": {
                        "544566d598f7ad87": {
                            "type": "string",
                            "defaultValue": "alert(\"Hello, World!\")"
                        }
                    }
                }, {
                    "opcode": "block_09621d2055793e94",
                    "text": "JavaScript: eval [dad673507df29888]",
                    "blockType": "reporter",
                    "arguments": {
                        "dad673507df29888": {
                            "type": "string",
                            "defaultValue": "prompt(\"Hello, World!\", \"The quick brown fox jumps over the lazy dog.\")"
                        }
                    }
                }, {
                    "opcode": "block_ffd8ad5bb8e49464",
                    "text": "Return [68d771da1ceb14b7] as string",
                    "blockType": "reporter",
                    "arguments": {
                        "68d771da1ceb14b7": {
                            "type": "string",
                            "defaultValue": "Hello, World!"
                        }
                    }
                }, {
                    "opcode": "block_211cc8527115295a",
                    "text": "Return [cee6d59e6cbc0974] as number.",
                    "blockType": "reporter",
                    "arguments": {
                        "cee6d59e6cbc0974": {
                            "type": "string",
                            "defaultValue": "1"
                        }
                    }
                }, {
                    "opcode": "block_2193f05180389f62",
                    "text": "Return [769b4f828b9f9bf8] as boolean.",
                    "blockType": "Boolean",
                    "arguments": {
                        "769b4f828b9f9bf8": {
                            "type": "string",
                            "defaultValue": "false"
                        }
                    }
                }, {
                    "opcode": "block_79c4e134dd203d2e",
                    "text": "Do nothing.",
                    "blockType": "command",
                    "arguments": {}
                }, {
                    "opcode": "block_515b6956b536bf5f",
                    "text": "Output nil",
                    "blockType": "reporter",
                    "arguments": {}
                }]
            }
        }
        async block_9dd51dacba5ca5de(args) {
            eval(String.prototype.concat(String("alert(\""), args["a1c7a4e9b7e1f5a4"], String("\")")))
        }
        async block_38de65ccce3e294d(args) {
            return (eval(String.prototype.concat(String("prompt(\""), args["19cb42928f4a8749"], String("\", \""), args["be3d4409278f82eb"], String("\")"))))
        }
        async block_2dc151d7636be23e(args) {
            Scratch.vm.greenFlag();
        }
        async block_e4f15c3c64a0135a(args) {
            Scratch.vm.stopAll();
        }
        async block_86a86c9953bf6fac(args) {
            return ((Scratch.vm.runtime.threads.length > 0))
        }
        async block_29c588bb43d7fd5e(args) {
            eval(args["544566d598f7ad87"])
        }
        async block_09621d2055793e94(args) {
            return (eval(args["dad673507df29888"]))
        }
        async block_ffd8ad5bb8e49464(args) {
            return (args["68d771da1ceb14b7"])
        }
        async block_211cc8527115295a(args) {
            return (args["cee6d59e6cbc0974"])
        }
        async block_2193f05180389f62(args) {
            return (args["769b4f828b9f9bf8"])
        }
        async block_79c4e134dd203d2e(args) {
            eval(("/* does nothing */"))
        }
        async block_515b6956b536bf5f(args) {
            return (("nil"))
        }
    }

    let extension = new Extension();
    // code compiled from extforge
    (async () => {
        eval(("alert(\"WARNING: OrBlocks is still in alpha, and can break! Use at your own risk.\")"))
    })();

    Scratch.extensions.register(extension);
})(Scratch);
