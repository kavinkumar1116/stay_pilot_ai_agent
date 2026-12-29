Below Based on the given changes if needed at the time only update the DB schema column name or add the new column.

http://localhost:3000/owner/masters/properties -- remove the input fileds (Property code , ownername, contact no, Email )in Add PG Property model popup and make it PG Property Master as edit/delete functionality.

http://localhost:3000/owner/masters/floors -- make it Floor Master as edit/delete functionality.

http://localhost:3000/owner/masters/room-types  -- make it Room Type Master as edit/delete functionality.

http://localhost:3000/owner/masters/amenities -- make it  Amenities Master as edit/delete functionality.

http://localhost:3000/owner/masters/payment-modes -- re-desing the Payment Mode Master like set us Payment details for PG onwer merchant Gpay, RazorPay dummy integration details section and not for Cash,Card  sicnario like when the pg onwers set the deatils as per the selected PG Property wise. and occupation, Permanent Address Field should be required 

http://localhost:3000/owner/residents -- Register Resident add the PG peoples Documents upload filed like ( Aadhar card, Licence, Pan Card ) as must required fields. 


http://localhost:3000/owner/rooms -- make it Rooms & Bed Availability Grid as edit/delete functionality. while each room bed has been occupide at the time don't give me the access to delete .

http://localhost:3000/owner/rent -- Set the lable for (Monthly Rent, Security Deposit) in Add Rent Configuration popup and make it Rent Configurations as edit/delete functionality.


http://localhost:3000/owner/billing -- Redesign only the Billing & Payments section of the page with a simple, compact, and user-friendly UI.

- Display the list of PG properties as cards.
- When the owner clicks a property card, display the room-wise billing details for that property.
- If all PG residents in a room have paid their monthly rent, display the room card in green.
- If any resident has an outstanding payment, display the room card in a pending status using an orange or red color.
- Each room card should display:
  - Room number
  - PG resident name
  - Bed number
  - Payment status (Paid/Pending)
  - Monthly rent amount

Keep the design clean, responsive, and compact. Do not modify any other sections or existing business logic.

http://localhost:3000/owner/reports -- Reports occupancy, Monthly Revenue, Pending Rent & Resident Reports based on the PG properity selection and Date Filter Selection 

http://localhost:3000/owner/users -- Make it Staff & Roles as edit/delete functionality.