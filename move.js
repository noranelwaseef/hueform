JS
// This script requires jQuery and jquery-form plugin
// You can use these ones from Cloudflare CDN:
// <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.2.1/jquery.min.js" integrity="sha256-hwg4gsxgFZhOsEEamdOYGBf13FyQuiTwlAQgxVSNgt4=" crossorigin="anonymous"></script>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery.form/4.2.2/jquery.form.min.js" integrity="sha256-2Pjr1OlpZMY6qesJM68t2v39t+lMLvxwpa8QlRjJroA=" crossorigin="anonymous"></script>
//
$('#bootstrapForm').submit(function (event) {
    event.preventDefault()
    var extraData = {}
    {
        /* Parsing input date id=1342810740 */
        var dateField = $("#1342810740_date").val()
        var timeField = $("#1342810740_time").val()
        let d = new Date(dateField)
        if (!isNaN(d.getTime())) {
            extraData["entry.1342810740_year"] = d.getFullYear()
            extraData["entry.1342810740_month"] = d.getMonth() + 1
            extraData["entry.1342810740_day"] = d.getUTCDate()
        }
        if (timeField && timeField.split(':').length >= 2) {
            let values = timeField.split(':')
            extraData["entry.1342810740_hour"] = values[0]
            extraData["entry.1342810740_minute"] = values[1]
        }
    }
    {
        /* Parsing input date id=1669299605 */
        var dateField = $("#1669299605_date").val()
        var timeField = $("#1669299605_time").val()
        let d = new Date(dateField)
        if (!isNaN(d.getTime())) {
            extraData["entry.1669299605_year"] = d.getFullYear()
            extraData["entry.1669299605_month"] = d.getMonth() + 1
            extraData["entry.1669299605_day"] = d.getUTCDate()
        }
        if (timeField && timeField.split(':').length >= 2) {
            let values = timeField.split(':')
            extraData["entry.1669299605_hour"] = values[0]
            extraData["entry.1669299605_minute"] = values[1]
        }
    }
    {
        /* Parsing input date id=744615633 */
        var dateField = $("#744615633_date").val()
        var timeField = $("#744615633_time").val()
        let d = new Date(dateField)
        if (!isNaN(d.getTime())) {
            extraData["entry.744615633_year"] = d.getFullYear()
            extraData["entry.744615633_month"] = d.getMonth() + 1
            extraData["entry.744615633_day"] = d.getUTCDate()
        }
        if (timeField && timeField.split(':').length >= 2) {
            let values = timeField.split(':')
            extraData["entry.744615633_hour"] = values[0]
            extraData["entry.744615633_minute"] = values[1]
        }
    }
    $('#bootstrapForm').ajaxSubmit({
        data: extraData,
        dataType: 'jsonp',  // This won't really work. It's just to use a GET instead of a POST to allow cookies from different domain.
        error: function () {
            // Submit of form should be successful but JSONP callback will fail because Google Forms
            // does not support it, so this is handled as a failure.
            alert('Form Submitted. Thanks.')
            // You can also redirect the user to a custom thank-you page:
            // window.location = 'http://www.mydomain.com/thankyoupage.html'
        }
    })
})