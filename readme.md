### notes backend rest api

1. user side

    | endpoint     | description                       | method |
    | ------------ | --------------------------------- | ------ |
    | `/users`     | get all users as list             | GET    |
    | `/users/:id` | get user by id                    | GET    |
    | `/users`     | create new user [`name`, `email`] | POST   |
    | `/users/:id` | delete user by id                 | DELETE |
    | `/users/:id` | update user information by id     | PUT    |

<hr>

2. notes side
   | endpoint | description | method |
   | ------------ | --------------------------------- | ------ |
   | `/notes` | get all notes as list | GET |
   | `/notes/:id` | get note by id | GET |
   |`/notes-by-user-id/:id`|get notes by owner id| GET|
   | `/notes` | create new note [`title`, `content`, `userId`] | POST |
   | `/notes/:id` | delete note by id | DELETE |
   | `/notes/:id` | update note information by id | PUT |
