cmake_minimum_required(VERSION 3.20)
project(fib_wasm LANGUAGES CXX)

if(NOT EMSCRIPTEN)
  message(FATAL_ERROR "Configure with Emscripten: emcmake cmake -B build ...")
endif()

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

set(CMAKE_RUNTIME_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR})

add_executable(fib fib.cpp)
set_target_properties(fib PROPERTIES SUFFIX ".wasm")
target_link_options(fib PRIVATE
  --no-entry
  -sEXPORTED_FUNCTIONS=["_fib"]
)

find_program(WAT2WASM wat2wasm REQUIRED)
add_custom_command(
  OUTPUT ${CMAKE_BINARY_DIR}/fib_wat.wasm
  COMMAND ${WAT2WASM} ${CMAKE_SOURCE_DIR}/fib.wat -o ${CMAKE_BINARY_DIR}/fib_wat.wasm
  DEPENDS ${CMAKE_SOURCE_DIR}/fib.wat
  VERBATIM
)
add_custom_target(fib_wat ALL DEPENDS ${CMAKE_BINARY_DIR}/fib_wat.wasm)
