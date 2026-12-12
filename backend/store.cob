identification division.
program-id. store.
data division.
working-storage section.
01 product-table.
    05 product-entry occurs 8 times.
        10 product-name pic x(20).
        10 product-description pic x(50).
        10 product-image-file-name pic x(20).
        10 product-price-in-cents pic 9(6).
        10 product-stock-quantity pic 9(3).
        10 product-quantity-in-cart pic 9(3).
01 highest-valid-product-id pic 9(3) value 8.
01 completed-order-count pic 9(6) value 0.
01 incoming-command-line pic x(40).
01 command-name pic x(20).
01 command-first-argument pic x(10).
01 command-second-argument pic x(10).
01 current-product-id pic 9(3).
01 requested-quantity pic 9(3).
01 product-table-position pic 9(3).
01 cart-total-quantity pic 9(5).
01 cart-total-price-in-cents pic 9(8).
01 cart-lines-written pic 9(3).
01 error-message-text pic x(30).
01 json-response-text pic x(4000).
01 json-response-write-position pic 9(4).
01 formatted-product-id pic z(5)9.
01 formatted-price-in-cents pic z(5)9.
01 formatted-quantity pic z(5)9.
01 formatted-order-number pic z(5)9.
01 formatted-total-price-in-cents pic z(7)9.
procedure division.
main-command-loop.
    perform load-product-catalog
    perform forever
        accept incoming-command-line
            on exception stop run
        end-accept
        perform read-command-parts
        move 1 to json-response-write-position
        move spaces to json-response-text
        perform process-command
        display function trim(json-response-text trailing)
    end-perform.

read-command-parts.
    move spaces to command-name command-first-argument command-second-argument
    unstring incoming-command-line delimited by space
        into command-name command-first-argument command-second-argument
    compute current-product-id = function numval(command-first-argument)
    compute requested-quantity = function numval(command-second-argument).

process-command.
    evaluate command-name
        when "LIST-PRODUCTS"
            perform handle-list-products-command
        when "GET-PRODUCT"
            perform handle-get-product-command
        when "GET-CART"
            perform append-cart-json-to-response
        when "ADD-TO-CART"
            perform handle-add-to-cart-command
        when "REMOVE-FROM-CART"
            perform handle-remove-from-cart-command
        when "CHECKOUT"
            perform handle-checkout-command
        when other
            move "Unknown command" to error-message-text
            perform build-error-response
    end-evaluate.

build-error-response.
    string '{"error":"' function trim(error-message-text) '"}'
        delimited by size
        into json-response-text with pointer json-response-write-position.

append-product-json-to-response.
    move current-product-id to formatted-product-id
    move product-price-in-cents(current-product-id) to formatted-price-in-cents
    move product-stock-quantity(current-product-id) to formatted-quantity
    string '{"id":' function trim(formatted-product-id)
        ',"name":"' function trim(product-name(current-product-id))
        '","description":"' function trim(product-description(current-product-id))
        '","price":' function trim(formatted-price-in-cents)
        ',"stock":' function trim(formatted-quantity)
        ',"image":"/images/' function trim(product-image-file-name(current-product-id))
        '"}'
        delimited by size
        into json-response-text with pointer json-response-write-position.

calculate-cart-totals.
    move 0 to cart-total-quantity cart-total-price-in-cents
    perform varying product-table-position from 1 by 1
            until product-table-position > highest-valid-product-id
        add product-quantity-in-cart(product-table-position) to cart-total-quantity
        compute cart-total-price-in-cents = cart-total-price-in-cents
            + product-price-in-cents(product-table-position)
            * product-quantity-in-cart(product-table-position)
    end-perform.

append-cart-json-to-response.
    perform calculate-cart-totals
    move 0 to cart-lines-written
    string '{"lines":[' delimited by size
        into json-response-text with pointer json-response-write-position
    perform varying product-table-position from 1 by 1
            until product-table-position > highest-valid-product-id
        if product-quantity-in-cart(product-table-position) > 0
            if cart-lines-written > 0
                string "," delimited by size
                    into json-response-text with pointer json-response-write-position
            end-if
            add 1 to cart-lines-written
            move product-table-position to formatted-product-id
            move product-price-in-cents(product-table-position) to formatted-price-in-cents
            move product-quantity-in-cart(product-table-position) to formatted-quantity
            string '{"id":' function trim(formatted-product-id)
                ',"name":"' function trim(product-name(product-table-position))
                '","price":' function trim(formatted-price-in-cents)
                ',"qty":' function trim(formatted-quantity)
                ',"image":"/images/' function trim(product-image-file-name(product-table-position))
                '"}'
                delimited by size
                into json-response-text with pointer json-response-write-position
        end-if
    end-perform
    move cart-total-quantity to formatted-quantity
    move cart-total-price-in-cents to formatted-total-price-in-cents
    string '],"count":' function trim(formatted-quantity)
        ',"total":' function trim(formatted-total-price-in-cents)
        '}'
        delimited by size
        into json-response-text with pointer json-response-write-position.

handle-list-products-command.
    string "[" delimited by size
        into json-response-text with pointer json-response-write-position
    perform varying current-product-id from 1 by 1
            until current-product-id > highest-valid-product-id
        if current-product-id > 1
            string "," delimited by size
                into json-response-text with pointer json-response-write-position
        end-if
        perform append-product-json-to-response
    end-perform
    string "]" delimited by size
        into json-response-text with pointer json-response-write-position.

handle-get-product-command.
    if current-product-id < 1 or current-product-id > highest-valid-product-id
        move "Item not found" to error-message-text
        perform build-error-response
    else
        perform append-product-json-to-response
    end-if.

handle-add-to-cart-command.
    evaluate true
        when current-product-id < 1 or current-product-id > highest-valid-product-id
            move "Item not found" to error-message-text
            perform build-error-response
        when requested-quantity = 0
            move "Invalid quantity" to error-message-text
            perform build-error-response
        when product-quantity-in-cart(current-product-id) + requested-quantity
                > product-stock-quantity(current-product-id)
            move "Not enough stock" to error-message-text
            perform build-error-response
        when other
            add requested-quantity to product-quantity-in-cart(current-product-id)
            perform append-cart-json-to-response
    end-evaluate.

handle-remove-from-cart-command.
    if current-product-id < 1 or current-product-id > highest-valid-product-id
        move "Item not found" to error-message-text
        perform build-error-response
    else
        move 0 to product-quantity-in-cart(current-product-id)
        perform append-cart-json-to-response
    end-if.

handle-checkout-command.
    perform calculate-cart-totals
    if cart-total-quantity = 0
        move "Cart is empty" to error-message-text
        perform build-error-response
    else
        perform reduce-stock-and-empty-cart
        add 1 to completed-order-count
        move completed-order-count to formatted-order-number
        move cart-total-price-in-cents to formatted-total-price-in-cents
        string '{"orderId":' function trim(formatted-order-number)
            ',"total":' function trim(formatted-total-price-in-cents)
            ',"status":"completed"}'
            delimited by size
            into json-response-text with pointer json-response-write-position
    end-if.

reduce-stock-and-empty-cart.
    perform varying product-table-position from 1 by 1
            until product-table-position > highest-valid-product-id
        subtract product-quantity-in-cart(product-table-position)
            from product-stock-quantity(product-table-position)
        move 0 to product-quantity-in-cart(product-table-position)
    end-perform.

load-product-catalog.
    move "Knight Plush" to product-name(1)
    move "A soft plush of the silent Knight." to product-description(1)
    move "knight-plush.jpg" to product-image-file-name(1)
    move 2400 to product-price-in-cents(1)
    move 12 to product-stock-quantity(1)
    move 0 to product-quantity-in-cart(1)
    move "Hornet Plush" to product-name(2)
    move "Needle-sharp style, extra soft." to product-description(2)
    move "hornet-plush.jpg" to product-image-file-name(2)
    move 2600 to product-price-in-cents(2)
    move 10 to product-stock-quantity(2)
    move 0 to product-quantity-in-cart(2)
    move "Pure Nail Replica" to product-name(3)
    move "Display replica of the Knight's nail." to product-description(3)
    move "nail-replica.jpg" to product-image-file-name(3)
    move 4500 to product-price-in-cents(3)
    move 5 to product-stock-quantity(3)
    move 0 to product-quantity-in-cart(3)
    move "Knight Figure" to product-name(4)
    move "Collectible vinyl figure of the Knight." to product-description(4)
    move "knight-figure.jpg" to product-image-file-name(4)
    move 3200 to product-price-in-cents(4)
    move 8 to product-stock-quantity(4)
    move 0 to product-quantity-in-cart(4)
    move "Hornet Figure" to product-name(5)
    move "Collectible figure of the Protector." to product-description(5)
    move "hornet-figure.jpg" to product-image-file-name(5)
    move 3600 to product-price-in-cents(5)
    move 6 to product-stock-quantity(5)
    move 0 to product-quantity-in-cart(5)
    move "Hallownest Hoodie" to product-name(6)
    move "Heavyweight hoodie with the Hallownest crest." to product-description(6)
    move "hoodie.jpg" to product-image-file-name(6)
    move 5500 to product-price-in-cents(6)
    move 9 to product-stock-quantity(6)
    move 0 to product-quantity-in-cart(6)
    move "Soul Vessel Mug" to product-name(7)
    move "Ceramic mug shaped like a soul vessel." to product-description(7)
    move "soul-mug.jpg" to product-image-file-name(7)
    move 1800 to product-price-in-cents(7)
    move 15 to product-stock-quantity(7)
    move 0 to product-quantity-in-cart(7)
    move "Enamel Pin Set" to product-name(8)
    move "Four hard enamel pins from Hallownest." to product-description(8)
    move "pin-set.jpg" to product-image-file-name(8)
    move 1200 to product-price-in-cents(8)
    move 20 to product-stock-quantity(8)
    move 0 to product-quantity-in-cart(8).
