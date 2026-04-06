local millennium = require("millennium")
local logger = require("logger")

local module_id = 0

local function on_load()
    module_id = millennium.add_browser_js(
        "steamcommunity_image_modal_fix.js",
        "^https://steamcommunity%.com/.*"
    )

    logger:info("Steam Image Modal Fix Overlay loaded, module_id = " .. tostring(module_id))
    millennium.ready()
end

local function on_unload()
    if module_id and module_id ~= 0 then
        millennium.remove_browser_module(module_id)
        logger:info("Steam Image Modal Fix Overlay unloaded")
    end
end

return {
    on_load = on_load,
    on_unload = on_unload
}