In this lesson, you will learn about the structure of the agent project and the basics of components

An agent is a modular system with different components of varying types, for example, skills, protocols, connections, ...

## File structure

The file structure of an AEA is fixed. Below you can see a typical agent project and a brief description of every file/directory: 

```bash 
aea_name                        
├── aea-config.yaml             AEA configuration
├── fetchai_private_key.txt     The private key file
├── connections                 Directory containing every connection developed by the agent's author.
│   └── connection_1            Connection 1
│   └── ...                     ...
├── contracts                   Directory containing every contracts developed by the agent's author.
│   └── contract_1              Contract 1
│   └── ...                     ...
├── protocols                   Directory containing every protocols developed by the agent's author.
│   └── protocol_1              Protocol 1
│   └── ...                     ...
├── skills                      Directory containing every skills developed by the agent's author.
│   └── skill_1                 Skill 1
│   └── ...                     ...
└── vendor                      Directory containing every component added from the registry, sorted by author.
    └── author_1                Every component by author_1
        ├── connections         Every connection by author_1
        ├── contracts           Every contract by author_1
        ├── protocols           Every protocols by author_1
        └── skills              Every skills by author_1
```

!!! info "In a general AEA project:"
    The top level directory has the AEA's name. Below that, there are: 

    * `aea-config.yaml` configuration file
    * Directories containing the connections, contracts, protocols, and skills developed by the agent's author 
    * `.build/` containing build artefacts
    * `.certs/` containing certificates 
    * File(s) containing the private keys of the agent 
    * `vendor` containing the connections, contracts, protocols and skills added from the registry sorted by author
    
Note that you can create new directories where necessary but the core structure must remain the same.

!!! example "Exercise"  
    Browse the directories and files of the `my_first_aea` you ran in the last lesson and compare it with the above structure.  

## AEA Configuration

The `aea-config.yaml` file is where an AEA can be configured. 

Let us configure the `my_first_aea` to print another message on display. 

!!! example "Configure the `my_first_aea`"  
    Under `my_first_aea`, open `aea-config.yaml` and change the value of "message" to something else. 
    
    Then run the agent: `aea run`

You should now see your message printed on the screen.
