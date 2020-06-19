1) I spent about 20 hours to complete this coding challenge.

2) I would have added 
     - Unit Testing using Jest
     - Few UI Features which gives user an option to choose different StockExchange[Currently it only has companies listed in
     the US StockExchange].
     
3) The most useful feature i encountered in react is the FileSaver package which is perfect for web apps to generate
files on the client.
Below code snippet is used for transferring blob data to a downloadable file.

FileSaver.saveAs(blob, 'StockHistory.json') - Please check this line in ExportFile.js

4) I will first try to replicate the same issue in production. Then i will fetch the production environment logs(error & info 
logs) in which i will check for the timestamp when i exactly tried to replicate this issue. 
Next step is to navigate to the File listed in the error log to the line number where the error occured.
Debug the issue, apply fix, test it and release the code fix for peer reviews before it finally merged to repository.

5) I found JSON as very easy to use and faster to transfer data between client-server model. Parsing through json data is easy than
XML


