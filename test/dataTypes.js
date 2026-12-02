const { expect } = require('chai');
const util = require('util');
const fs = require('fs');
const db2a = require('../lib/db2a');

const {
  BLOB, BINARY, IN, OUT, INOUT, INT, CHAR, NUMERIC, BOOLEAN, dbstmt, dbconn,
} = db2a;

// Helper: run a DDL/DML statement on a fresh statement handle so errors
// surface immediately. Used by the binary bindParameters regression
// tests when creating their scratch tables.
function runDDL(dbConn, sql) {
  const s = new dbstmt(dbConn);
  try {
    s.execSync(sql);
  } finally {
    s.close();
  }
}

describe('Data Type Test', () => {
  let dbConn, dbStmt;

  before(() => {
    dbConn = new dbconn();
    dbConn.conn('*LOCAL');
  });

  after(() => {
    dbConn.disconn();
    dbConn.close();
  });

  beforeEach(() => {
    dbStmt = new dbstmt(dbConn);
  });

  afterEach(() => {
    dbStmt.close();
  });

  describe('select number types', () => {
    it('smallint', (done) => {
      const sql = 'select * from (values smallint( -32768 )) as x (smallint_val)';
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.equal('-32768');
        done();
      });
    });


    it('int', (done) => {
      const sql = 'select * from (values int( -2147483648 )) as x (int_val)';
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.equal('-2147483648');
        done();
      });
    });


    it('bigint', (done) => {
      const sql = 'select * from (values bigint( -9223372036854775808 )) as x (bigint_val)';
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.equal('-9223372036854775808');
        done();
      });
    });


    // it('real', (done) => {
    //   let sql = 'select * from (values real( -12345.54321 )) as x (real_val)',
    //     dbConn = new dbconn();

    //   dbConn.conn('*LOCAL');

    //   let dbStmt = new dbstmt(dbConn);

    //   dbStmt.exec(sql, (result, error) => {
    //     expect(error).to.be.null;
    //     expect(result).to.be.an('array');
    //     expect(result.length).to.be.greaterThan(0);
    //     expect(Object.values(result[0])[0] ).to.equal("-12345.54321");
    //     done();
    //   });
    // });
  });


  // describe('bind parameters blob/binary/varbinary', () => {
  //   it('create tables for test', (done) => {
  //     const user = (process.env.USER).toUpperCase();
  //     const sql = [
  //       `CREATE SCHEMA IF NOT EXISTS ${user}`,
  //       `CREATE OR REPLACE TABLE ${user}.BLOBTEST(BLOB_COLUMN BLOB(512k))`,
  //       `CREATE OR REPLACE TABLE ${user}.BINARYTEST(BINARY_COLUMN BINARY(5000))`,
  //       `CREATE OR REPLACE TABLE ${user}.VARBINTEST(VARBINARY_COLUMN VARBINARY(5000))`
  //     ];
  //     for (let i = 0; i < sql.length; i++) {
  //       dbStmt.execSync(sql[i], (result, err) => { });
  //       dbStmt.closeCursor();
  //     }
  //     done();
  //   });

  //   it('runs SQLExecute and to bind blob', (done) => {
  //     const user = (process.env.USER).toUpperCase();
  //     // Table which only contains one BLOB(512k) Field
  //     const sql = `INSERT INTO ${user}.BLOBTEST(BLOB_COLUMN) VALUES(?)`;
  //     fs.readFile(`${__dirname}/../README.md`, (error, buffer) => {
  //       if (error) {
  //         throw error;
  //       }
  //       dbStmt.prepare(sql, (error) => {
  //         if (error) {
  //           throw error;
  //         }
  //         dbStmt.bindParam([[buffer, IN, BLOB]], (error) => {
  //           if (error) {
  //             throw error;
  //           }
  //           dbStmt.execute((result, error) => {
  //             if (error) {
  //               console.log(util.inspect(error));
  //               throw error;
  //             }
  //             expect(error).to.be.null;
  //             done();
  //           });
  //         });
  //       });
  //     });
  //   });


  //   it('runs SQLExecute and to bind blob (1-D array)', (done) => {
  //     const user = (process.env.USER).toUpperCase();
  //     // Table which only contains one BLOB(512k) Field
  //     const sql = `INSERT INTO ${user}.BLOBTEST(BLOB_COLUMN) VALUES(?)`;
  //     fs.readFile(`${__dirname}/../README.md`, (error, buffer) => {
  //       if (error) {
  //         throw error;
  //       }
  //       dbStmt.prepare(sql, (error) => {
  //         if (error) {
  //           throw error;
  //         }
  //         dbStmt.bindParam([buffer], (error) => {
  //           if (error) {
  //             throw error;
  //           }
  //           dbStmt.execute((result, error) => {
  //             if (error) {
  //               console.log(util.inspect(error));
  //               throw error;
  //             }
  //             expect(error).to.be.null;
  //             done();
  //           });
  //         });
  //       });
  //     });
  //   });


  //   it('runs SQLExecute and to bind blob (bindParameters)', (done) => {
  //     const user = (process.env.USER).toUpperCase();
  //     // Table which only contains one BLOB(512k) Field
  //     const sql = `INSERT INTO ${user}.BLOBTEST(BLOB_COLUMN) VALUES(?)`;
  //     fs.readFile(`${__dirname}/../README.md`, (error, buffer) => {
  //       if (error) {
  //         throw error;
  //       }
  //       dbStmt.prepare(sql, (error) => {
  //         if (error) {
  //           throw error;
  //         }
  //         dbStmt.bindParameters([buffer], (error) => {
  //           if (error) {
  //             throw error;
  //           }
  //           dbStmt.execute((result, error) => {
  //             if (error) {
  //               console.log(util.inspect(error));
  //               throw error;
  //             }
  //             expect(error).to.be.null;
  //             done();
  //           });
  //         });
  //       });
  //     });
  //   });


  //   it('runs SQLExecute and to bind binary', (done) => {
  //     const user = (process.env.USER).toUpperCase();
  //     // Table which only contains one BLOB(10) Field
  //     const sql = `INSERT INTO ${user}.BINARYTEST(BINARY_COLUMN) VALUES(?)`;
  //     fs.readFile(`${__dirname}/../README.md`, (error, buffer) => {
  //       if (error) {
  //         throw error;
  //       }
  //       dbStmt.prepare(sql, (error) => {
  //         if (error) {
  //           throw error;
  //         }
  //         dbStmt.bindParam([[buffer, IN, BINARY]], (error) => {
  //           if (error) {
  //             throw error;
  //           }
  //           dbStmt.execute((result, error) => {
  //             if (error) {
  //               throw error;
  //             }
  //             expect(error).to.be.null;
  //             done();
  //           });
  //         });
  //       });
  //     });
  //   });


  //   it('runs SQLExecute and to bind binary (1-D array)', (done) => {
  //     const user = (process.env.USER).toUpperCase();
  //     // Table which only contains one BLOB(10) Field
  //     const sql = `INSERT INTO ${user}.BINARYTEST(BINARY_COLUMN) VALUES(?)`;
  //     fs.readFile(`${__dirname}/../README.md`, (error, buffer) => {
  //       if (error) {
  //         throw error;
  //       }
  //       dbStmt.prepare(sql, (error) => {
  //         if (error) {
  //           throw error;
  //         }
  //         dbStmt.bindParam([buffer], (error) => {
  //           if (error) {
  //             throw error;
  //           }
  //           dbStmt.execute((result, error) => {
  //             if (error) {
  //               throw error;
  //             }
  //             expect(error).to.be.null;
  //             done();
  //           });
  //         });
  //       });
  //     });
  //   });


  //   it('runs SQLExecute and to bind binary (bindParameters)', (done) => {
  //     const user = (process.env.USER).toUpperCase();
  //     // Table which only contains one BLOB(10) Field
  //     const sql = `INSERT INTO ${user}.BINARYTEST(BINARY_COLUMN) VALUES(?)`;
  //     fs.readFile(`${__dirname}/../README.md`, (error, buffer) => {
  //       if (error) {
  //         throw error;
  //       }
  //       dbStmt.prepare(sql, (error) => {
  //         if (error) {
  //           throw error;
  //         }
  //         dbStmt.bindParameters([buffer], (error) => {
  //           if (error) {
  //             throw error;
  //           }
  //           dbStmt.execute((result, error) => {
  //             if (error) {
  //               throw error;
  //             }
  //             expect(error).to.be.null;
  //             done();
  //           });
  //         });
  //       });
  //     });
  //   });


  //   it('runs SQLExecute and to bind varbinary', (done) => {
  //     const user = (process.env.USER).toUpperCase();
  //     // Table which only contains one VARBINARY(10) Field
  //     const sql = `INSERT INTO ${user}.VARBINTEST(VARBINARY_COLUMN) VALUES(?)`;
  //     fs.readFile(`${__dirname}/../README.md`, (error, buffer) => {
  //       if (error) {
  //         throw error;
  //       }
  //       dbStmt.prepare(sql, (error) => {
  //         if (error) {
  //           throw error;
  //         }
  //         dbStmt.bindParam([[buffer, IN, BLOB]], (error) => {
  //           if (error) {
  //             throw error;
  //           }
  //           dbStmt.execute((result, error) => {
  //             if (error) {
  //               console.log(util.inspect(error));
  //               throw error;
  //             }
  //             expect(error).to.be.null;
  //             done();
  //           });
  //         });
  //       });
  //     });
  //   });
  // });


  // it('runs SQLExecute and to bind varbinary (1-D array)', (done) => {
  //   const user = (process.env.USER).toUpperCase();
  //   // Table which only contains one VARBINARY(10) Field
  //   const sql = `INSERT INTO ${user}.VARBINTEST(VARBINARY_COLUMN) VALUES(?)`;
  //   fs.readFile(`${__dirname}/../README.md`, (error, buffer) => {
  //     if (error) {
  //       throw error;
  //     }
  //     dbStmt.prepare(sql, (error) => {
  //       if (error) {
  //         throw error;
  //       }
  //       dbStmt.bindParam([buffer], (error) => {
  //         if (error) {
  //           throw error;
  //         }
  //         dbStmt.execute((result, error) => {
  //           if (error) {
  //             console.log(util.inspect(error));
  //             throw error;
  //           }
  //           expect(error).to.be.null;
  //           done();
  //         });
  //       });
  //     });
  //   });
  // });

  // it('runs SQLExecute and to bind varbinary (bindParameters)', (done) => {
  //   const user = (process.env.USER).toUpperCase();
  //   // Table which only contains one VARBINARY(10) Field
  //   const sql = `INSERT INTO ${user}.VARBINTEST(VARBINARY_COLUMN) VALUES(?)`;
  //   fs.readFile(`${__dirname}/../README.md`, (error, buffer) => {
  //     if (error) {
  //       throw error;
  //     }
  //     dbStmt.prepare(sql, (error) => {
  //       if (error) {
  //         throw error;
  //       }
  //       dbStmt.bindParameters([buffer], (error) => {
  //         if (error) {
  //           throw error;
  //         }
  //         dbStmt.execute((result, error) => {
  //           if (error) {
  //             console.log(util.inspect(error));
  //             throw error;
  //           }
  //           expect(error).to.be.null;
  //           done();
  //         });
  //       });
  //     });
  //   });
  // });


  describe('select char types', () => {
    it('char', (done) => {
      const sql = "select * from (values cast('ABCDE' as char(5))) as x (char_val)";
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.equal('ABCDE');
        done();
      });
    });

    it('char with padding', (done) => {
      const sql = "select * from (values cast('AB' as char(5))) as x (char_val)";
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.equal('AB   ');
        done();
      });
    });

    it('varchar', (done) => {
      const sql = "select * from (values cast('ABCDE' as varchar(10))) as x (varchar_val)";
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.equal('ABCDE');
        done();
      });
    });

    it('char with 4-byte UTF-8 characters', (done) => {
      // U+1F600 (😀) is 4 bytes in UTF-8. For CHAR(2), colPrecise=2,
      // bind buffer = 2 * 4 + 1 = 9 bytes. Two 4-byte chars = 8 bytes + null = 9,
      // which exactly fills the buffer, testing the null terminator boundary.
      const emoji = '\u{1F600}\u{1F601}';
      const sql = 'select cast(? as char(8) ccsid 1208) as char_val from sysibm.sysdummy1';
      dbStmt.prepare(sql, (error) => {
        if (error) { throw error; }
        dbStmt.bindParameters([emoji], (error) => {
          if (error) { throw error; }
          dbStmt.execute((out, error) => {
            if (error) { throw error; }
            dbStmt.fetchAll((result, error) => {
              if (error) { throw error; }
              expect(result).to.be.an('array');
              expect(result.length).to.be.greaterThan(0);
              expect(result[0].CHAR_VAL).to.equal(emoji);
              done();
            });
          });
        });
      });
    });
  });

  describe('select boolean type', () => {
    it('boolean true', (done) => {
      const sql = "select * from (values boolean('true')) as x (bool_val)";
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.equal(true);
        done();
      });
    });

    it('boolean false', (done) => {
      const sql = "select * from (values boolean('false')) as x (bool_val)";
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.equal(false);
        done();
      });
    });

    it('boolean null', (done) => {
      const sql = 'select * from (values cast(null as boolean)) as x (bool_val)';
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.be.null;
        done();
      });
    });
  });

  describe('bind boolean type', () => {
    // Round-trips a JS boolean through a real BOOLEAN column: binds true/false/null
    // as a parameter (write path) then reads it back (read path from a driver-
    // described BOOLEAN column). The IBM i CLI rejects SQL_C_BIT for a BOOLEAN
    // parameter, so bindParams binds the value as an integer 1/0 (SQL_C_LONG).
    const user = (process.env.USER).toUpperCase();
    const table = `${user}.BOOLBIND`;

    before(() => {
      const setup = new dbstmt(dbConn);
      try { setup.execSync(`DROP TABLE ${table}`); } catch (e) { /* may not exist */ }
      setup.execSync(`CREATE TABLE ${table} (ID INT, FLAG BOOLEAN)`);
      setup.close();
    });

    after(() => {
      const cleanup = new dbstmt(dbConn);
      try { cleanup.execSync(`DROP TABLE ${table}`); } catch (e) { /* ignore */ }
      cleanup.close();
    });

    function roundTrip(id, value, expected, done) {
      dbStmt.prepare(`INSERT INTO ${table} (ID, FLAG) VALUES (?, ?)`, (error) => {
        expect(error).to.be.null;
        dbStmt.bindParameters([id, value], (error) => {
          expect(error).to.be.null;
          dbStmt.execute((out, error) => {
            expect(error).to.be.null;
            const reader = new dbstmt(dbConn);
            reader.exec(`SELECT FLAG FROM ${table} WHERE ID = ${id}`, (result, error) => {
              expect(error).to.be.null;
              expect(result).to.be.an('array');
              expect(result.length).to.be.greaterThan(0);
              expect(result[0].FLAG).to.equal(expected);
              reader.close();
              done();
            });
          });
        });
      });
    }

    it('binds boolean true', (done) => {
      roundTrip(1, true, true, done);
    });

    it('binds boolean false', (done) => {
      roundTrip(2, false, false, done);
    });

    it('binds boolean null', (done) => {
      roundTrip(3, null, null, done);
    });

    // fetch() has its own column-conversion switch, separate from the one
    // fetchAll()/exec() use, so a BOOLEAN column has to be handled in both.
    it('returns a boolean from single-row fetch', (done) => {
      dbStmt.prepare(`SELECT FLAG FROM ${table} WHERE ID = 1`, (error) => {
        expect(error).to.be.null;
        dbStmt.execute((out, error) => {
          expect(error).to.be.null;
          dbStmt.fetch((result, error) => {
            expect(result).to.be.an('object');
            expect(result.FLAG).to.equal(true);
            done();
          });
        });
      });
    });

    it('returns false from single-row fetch', (done) => {
      dbStmt.prepare(`SELECT FLAG FROM ${table} WHERE ID = 2`, (error) => {
        expect(error).to.be.null;
        dbStmt.execute((out, error) => {
          expect(error).to.be.null;
          dbStmt.fetch((result, error) => {
            expect(result).to.be.an('object');
            expect(result.FLAG).to.equal(false);
            done();
          });
        });
      });
    });

    it('returns null from single-row fetch of a null boolean', (done) => {
      dbStmt.prepare(`SELECT FLAG FROM ${table} WHERE ID = 3`, (error) => {
        expect(error).to.be.null;
        dbStmt.execute((out, error) => {
          expect(error).to.be.null;
          dbStmt.fetch((result, error) => {
            expect(result).to.be.an('object');
            expect(result.FLAG).to.be.null;
            done();
          });
        });
      });
    });

    // Every other boolean read test selects a single row holding a single
    // column. fetchData copies the column per cell and buildJsObject walks
    // rows and columns, so read a mixed-type multi-row result as well.
    it('returns a boolean for every row of a multi-row result', (done) => {
      const sql = `SELECT ID, FLAG FROM ${table} WHERE ID IN (1, 2, 3) ORDER BY ID`;
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.equal(3);
        expect(result[0].FLAG).to.equal(true);
        expect(result[1].FLAG).to.equal(false);
        expect(result[2].FLAG).to.be.null;
        done();
      });
    });

    // getSQLType() names type 16 BOOLEAN, which reaches JS as fieldInfo().TypeName.
    it('describes a BOOLEAN column as type 16, TypeName BOOLEAN', (done) => {
      dbStmt.prepare(`SELECT FLAG FROM ${table} WHERE ID = 1`, (error) => {
        expect(error).to.be.null;
        dbStmt.execute((out, error) => {
          expect(error).to.be.null;
          const info = dbStmt.fieldInfo(0);
          expect(info.Type).to.equal(16);
          expect(info.TypeName).to.equal('BOOLEAN');
          done();
        });
      });
    });

    // The 2-D bindParams API takes [value, io, indicator] triples and reaches a
    // different branch of bindParams() than the 1-D bindParameters() used above:
    // "bindIndicator == 5" rather than "value.IsBoolean()". Both were changed
    // from SQL_C_BIT to SQL_C_LONG, but only the 1-D branch had coverage.
    function roundTrip2D(id, value, expected, done) {
      dbStmt.prepare(`INSERT INTO ${table} (ID, FLAG) VALUES (?, ?)`, (error) => {
        expect(error).to.be.null;
        dbStmt.bindParam([[id, IN, INT], [value, IN, BOOLEAN]], (error) => {
          expect(error).to.be.null;
          dbStmt.execute((out, error) => {
            expect(error).to.be.null;
            const reader = new dbstmt(dbConn);
            reader.exec(`SELECT FLAG FROM ${table} WHERE ID = ${id}`, (result, error) => {
              expect(error).to.be.null;
              expect(result).to.be.an('array');
              expect(result.length).to.be.greaterThan(0);
              expect(result[0].FLAG).to.equal(expected);
              reader.close();
              done();
            });
          });
        });
      });
    }

    it('binds boolean true through the 2-D bindParams API', (done) => {
      roundTrip2D(4, true, true, done);
    });

    it('binds boolean false through the 2-D bindParams API', (done) => {
      roundTrip2D(5, false, false, done);
    });
  });

  describe('boolean output parameter', () => {
    // Exercises the output side of the boolean parameter binding, which
    // fetchSp() converts back to a JS boolean.
    const user = (process.env.USER).toUpperCase();
    const proc = `${user}.BOOLNOT`;

    before(() => {
      const setup = new dbstmt(dbConn);
      setup.execSync(`CREATE OR REPLACE PROCEDURE ${proc} (INOUT P BOOLEAN)
                      BEGIN
                        SET P = NOT P;
                      END`);
      setup.close();
    });

    after(() => {
      const cleanup = new dbstmt(dbConn);
      try { cleanup.execSync(`DROP PROCEDURE ${proc}`); } catch (e) { /* ignore */ }
      cleanup.close();
    });

    it('returns a boolean output parameter', (done) => {
      dbStmt.prepare(`CALL ${proc}(?)`, (error) => {
        expect(error).to.be.null;
        dbStmt.bindParameters([true], (error) => {
          expect(error).to.be.null;
          dbStmt.execute((out, error) => {
            expect(error).to.be.null;
            expect(out).to.be.an('array');
            expect(out[0]).to.equal(false);
            done();
          });
        });
      });
    });

    it('returns a boolean output parameter in the false to true direction', (done) => {
      dbStmt.prepare(`CALL ${proc}(?)`, (error) => {
        expect(error).to.be.null;
        dbStmt.bindParameters([false], (error) => {
          expect(error).to.be.null;
          dbStmt.execute((out, error) => {
            expect(error).to.be.null;
            expect(out).to.be.an('array');
            expect(out[0]).to.equal(true);
            done();
          });
        });
      });
    });
  });

  describe('boolean output parameter shapes', () => {
    // Two shapes the INOUT round-trip above never reaches: a pure OUT
    // parameter bound through the 2-D API, and a procedure that sets the
    // parameter to NULL.
    const user = (process.env.USER).toUpperCase();
    const proc = `${user}.BOOLSHAPES`;

    before(() => {
      const setup = new dbstmt(dbConn);
      setup.execSync(`CREATE OR REPLACE PROCEDURE ${proc} (OUT P1 BOOLEAN, INOUT P2 BOOLEAN)
                      BEGIN
                        SET P1 = TRUE;
                        SET P2 = NULL;
                      END`);
      setup.close();
    });

    after(() => {
      const cleanup = new dbstmt(dbConn);
      try { cleanup.execSync(`DROP PROCEDURE ${proc}`); } catch (e) { /* ignore */ }
      cleanup.close();
    });

    it('returns a pure OUT boolean parameter', (done) => {
      dbStmt.prepare(`CALL ${proc}(?, ?)`, (error) => {
        expect(error).to.be.null;
        dbStmt.bindParam([[false, OUT, BOOLEAN], [true, INOUT, BOOLEAN]], (error) => {
          expect(error).to.be.null;
          dbStmt.execute((out, error) => {
            expect(error).to.be.null;
            expect(out).to.be.an('array');
            expect(out[0]).to.equal(true);
            done();
          });
        });
      });
    });

    // fetchSp() reads the parameter buffer directly and never consults the
    // null indicator, so a NULL set by the procedure is expected to come back
    // as false rather than null. This test is expected to fail.
    it('returns null for a boolean output parameter set to NULL', (done) => {
      dbStmt.prepare(`CALL ${proc}(?, ?)`, (error) => {
        expect(error).to.be.null;
        dbStmt.bindParam([[false, OUT, BOOLEAN], [true, INOUT, BOOLEAN]], (error) => {
          expect(error).to.be.null;
          dbStmt.execute((out, error) => {
            expect(error).to.be.null;
            expect(out).to.be.an('array');
            expect(out[1]).to.be.null;
            done();
          });
        });
      });
    });
  });

  describe('null output parameters of every bound type', () => {
    // fetchSp() reads each output parameter's buffer directly. Without the
    // indicator check it reports whatever that buffer holds once the procedure
    // has returned NULL, which differs per bound C type. One test per type, so
    // a pre-fix run records exactly what each one came back as.
    const user = (process.env.USER).toUpperCase();
    const proc = `${user}.NULLOUT`;

    before(() => {
      const setup = new dbstmt(dbConn);
      setup.execSync(`CREATE OR REPLACE PROCEDURE ${proc} (
                        INOUT P_CHAR CHAR(10),
                        INOUT P_INT INT,
                        INOUT P_DEC DECIMAL(7,2),
                        INOUT P_BOOL BOOLEAN)
                      BEGIN
                        SET P_CHAR = NULL;
                        SET P_INT = NULL;
                        SET P_DEC = NULL;
                        SET P_BOOL = NULL;
                      END`);
      setup.close();
    });

    after(() => {
      const cleanup = new dbstmt(dbConn);
      try { cleanup.execSync(`DROP PROCEDURE ${proc}`); } catch (e) { /* ignore */ }
      cleanup.close();
    });

    // Bound with the 2-D API so each parameter's C type is chosen explicitly:
    // CHAR -> SQL_C_CHAR, INT -> SQL_C_BIGINT, NUMERIC -> SQL_C_DOUBLE,
    // BOOLEAN -> SQL_C_LONG. Every fetchSp() branch is therefore exercised.
    function callNullOut(assert, done) {
      dbStmt.prepare(`CALL ${proc}(?, ?, ?, ?)`, (error) => {
        expect(error).to.be.null;
        dbStmt.bindParam([
          ['abcdefghij', INOUT, CHAR],
          [42, INOUT, INT],
          [3.14, INOUT, NUMERIC],
          [true, INOUT, BOOLEAN],
        ], (error) => {
          expect(error).to.be.null;
          dbStmt.execute((out, error) => {
            expect(error).to.be.null;
            expect(out).to.be.an('array');
            expect(out.length).to.equal(4);
            assert(out);
            done();
          });
        });
      });
    }

    it('returns null for a NULL CHAR output parameter', (done) => {
      callNullOut((out) => { expect(out[0]).to.be.null; }, done);
    });

    it('returns null for a NULL INTEGER output parameter', (done) => {
      callNullOut((out) => { expect(out[1]).to.be.null; }, done);
    });

    it('returns null for a NULL DECIMAL output parameter', (done) => {
      callNullOut((out) => { expect(out[2]).to.be.null; }, done);
    });

    it('returns null for a NULL BOOLEAN output parameter', (done) => {
      callNullOut((out) => { expect(out[3]).to.be.null; }, done);
    });
  });

  describe('select datalink type', () => {
    // SQL_DATALINK moved from 16 to -400 to make room for the true BOOLEAN type,
    // so these tests guard against a DATALINK column being mis-typed. DB2 for i
    // does not allow casting a character string to DATALINK (SQLCODE -461); a
    // DATALINK value must be built with DLVALUE(). The driver returns it as the
    // string URL via the default string-column path.
    const user = (process.env.USER).toUpperCase();
    const dlTable = `${user}.DLTEST`;

    before(() => {
      const setup = new dbstmt(dbConn);
      try { setup.execSync(`DROP TABLE ${dlTable}`); } catch (e) { /* may not exist */ }
      setup.execSync(`CREATE TABLE ${dlTable} (ID INT, LINK DATALINK(200))`);
      setup.execSync(`INSERT INTO ${dlTable} (ID, LINK) VALUES (1, DLVALUE('http://example.com/file.txt'))`);
      setup.close();
    });

    after(() => {
      const cleanup = new dbstmt(dbConn);
      try { cleanup.execSync(`DROP TABLE ${dlTable}`); } catch (e) { /* ignore */ }
      cleanup.close();
    });

    it('datalink with URL', (done) => {
      const sql = "select dlvalue('http://example.com/file.txt') as datalink_val from sysibm.sysdummy1";
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        const value = Object.values(result[0])[0];
        expect(value).to.be.a('string');
        // DB2 normalizes the URL scheme and host to uppercase.
        expect(value.toLowerCase()).to.equal('http://example.com/file.txt');
        done();
      });
    });

    // The test above uses dlvalue(), an expression. This reads a real DATALINK
    // column, which is the case the -400 renumbering is actually about.
    //
    // Note: there is deliberately no assertion on fieldInfo().Type here. A real
    // DATALINK column describes as type 12 (VARCHAR) over CLI, as do dlvalue()
    // and cast(null as datalink) -- all three were measured. The -400 code does
    // not appear in result-set metadata at all, so getSQLType()'s SQL_DATALINK
    // case is unreachable from a query and there is nothing to assert against.
    it('reads a real DATALINK column as its URL string', (done) => {
      const sql = `SELECT LINK FROM ${dlTable} WHERE ID = 1`;
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        const value = Object.values(result[0])[0];
        expect(value).to.be.a('string');
        expect(value.toLowerCase()).to.contain('http://example.com/file.txt');
        done();
      });
    });

    it('datalink null', (done) => {
      const sql = 'select * from (values cast(null as datalink)) as x (datalink_val)';
      dbStmt.exec(sql, (result, error) => {
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.be.null;
        done();
      });
    });
  });

  describe('exec read blob test', () => {
    it('performs action of given SQL String', (done) => {
      const sql = 'SELECT CAST(\'test\' AS BLOB(10k)) FROM SYSIBM.SYSDUMMY1';
      dbStmt.exec(sql, (result, error) => {
        if (error) {
          console.log(util.inspect(error));
          throw error;
        }
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.be.instanceOf(Buffer);
        done();
      });
    });
  });


  describe('exec read binary test', () => {
    it('performs action of given SQL String', (done) => {
      const sql = 'SELECT CAST(\'test\' AS BINARY(10)) FROM SYSIBM.SYSDUMMY1';
      dbStmt.exec(sql, (result, error) => {
        if (error) {
          console.log(util.inspect(error));
          throw error;
        }
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.be.instanceOf(Buffer);
        done();
      });
    });
  });


  describe('exec read varbinary test', () => {
    it('performs action of given SQL String', (done) => {
      const sql = 'SELECT CAST(\'test\' AS VARBINARY(10)) FROM SYSIBM.SYSDUMMY1';
      dbStmt.exec(sql, (result, error) => {
        if (error) {
          console.log(util.inspect(error));
          throw error;
        }
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result.length).to.be.greaterThan(0);
        expect(Object.values(result[0])[0]).to.be.instanceOf(Buffer);
        done();
      });
    });
  });

  describe('inconsitent data', () => {
    it('handle ABC/10 error in exec', (done) => {
      const sql = `SELECT 'ABC'/10 AS DIVERR from sysibm.sysdummy1`;
      dbStmt.exec(sql, (result, error) => {
        if (error) {
          console.log(util.inspect(error));
          throw error;
        }
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result[0].DIVERR).to.equal('-');
        done();
      });
    });

    it('handle ABC/10 error in fetch', (done) => {
      const sql = `SELECT 'ABC'/10 AS DIVERR from sysibm.sysdummy1`;
      dbStmt.prepare(sql, (error) => {
        dbStmt.execute((outParams, error) => {
          dbStmt.fetch((result, error) => {
            expect(error).to.equal(1);
            expect(result).to.be.an('object');
            expect(result.DIVERR).to.equal('-');
            done();
          });
        });
      });
    });

    it('handle ABC/10 error in fetchAll', (done) => {
      const sql = `SELECT 'ABC'/10 AS DIVERR from sysibm.sysdummy1`;
      dbStmt.prepare(sql, (error) => {
        dbStmt.execute((outParams, error) => {
          dbStmt.fetchAll((result, error) => {
            if (error) {
              console.log(util.inspect(error));
              throw error;
            }
            expect(error).to.be.null;
            expect(result).to.be.an('array');
            expect(result[0].DIVERR).to.equal('-');
            done();
          });
        });
      });
    });

    it('handle ABC/10 error in execSync', (done) => {
      const sql = `SELECT 'ABC'/10 AS DIVERR from sysibm.sysdummy1`;
      dbStmt.execSync(sql, (result, error) => {
        if (error) {
          console.log(util.inspect(error));
          throw error;
        }
        expect(error).to.be.null;
        expect(result).to.be.an('array');
        expect(result[0].DIVERR).to.equal('-');
        done();
      });
    });

    it('handle ABC/10 error in fetchSync', (done) => {
      const sql = `SELECT 'ABC'/10 AS DIVERR from sysibm.sysdummy1`;
      const dbConn = new dbconn();
      dbConn.conn('*LOCAL');

      const dbStmt = new dbstmt(dbConn);
      dbStmt.prepareSync(sql, (error) => {
        dbStmt.executeSync((out, error) => {
          dbStmt.fetchSync((result, error) => {
            expect(error).to.equal(1);
            expect(result).to.be.an('object');
            expect(result.DIVERR).to.equal('-');
            done();
          });
        });
      });
    });

    it('handle ABC/10 error in fetchAllSync', (done) => {
      const sql = `SELECT 'ABC'/10 AS DIVERR from sysibm.sysdummy1`;
      dbStmt.prepareSync(sql, (error) => {
        dbStmt.executeSync((outParams, error) => {
          dbStmt.fetchAllSync((result, error) => {
            if (error) {
              console.log(util.inspect(error));
              throw error;
            }
            expect(error).to.be.null;
            expect(result).to.be.an('array');
            expect(result[0].DIVERR).to.equal('-');
            done();
          });
        });
      });
    });
  });

  // Regression tests for BLOB/BINARY/VARBINARY parameter binding.
  //
  // The native bindParams path previously bound the caller's V8-owned
  // Buffer memory directly for binary types, and freeSp() then passed it
  // to free() after execute. Freeing memory V8 still owns corrupts the
  // heap: the allocator writes into the caller's Buffer, other
  // allocations reuse the memory while the Buffer still points at it,
  // and V8 frees it a second time later (SIGSEGV / SIGILL). Values are
  // now copied into memory the driver owns.
  //
  // Each test asserts BOTH:
  //   1. the row round-trips correctly (server side), AND
  //   2. the caller's input Buffer is unchanged after the INSERT.
  // Assertion (2) is the load-bearing one — without it, a future
  // change could re-introduce the "bind the V8 pointer directly"
  // shortcut and still pass.
  describe('bind binary parameters (regression: caller Buffer integrity)', () => {
    // Tables live in the current user's default schema, matching the
    // idiom used elsewhere in the suite (see "The stored procedure
    // with result set issue" test in misc.js). CREATE OR REPLACE makes
    // the DDL idempotent across re-runs, and ON REPLACE DELETE ROWS
    // empties a table left behind by a crashed run (Db2 for i keeps the
    // existing rows by default). The tables are dropped after.
    const user = (process.env.USER).toUpperCase();
    const table = `${user}.BLOBBIND`;
    const varbinTable = `${user}.VARBINBIND`;
    const binTable = `${user}.BINBIND`;
    const multiTable = `${user}.MULTIBIND`;

    before(() => {
      // BLOB(8M) — much larger than the payloads, so a binding that
      // allocated the declared size would be noticeably wasteful.
      runDDL(dbConn, `CREATE OR REPLACE TABLE ${table} (ID INTEGER NOT NULL, DATA BLOB(8M)) ON REPLACE DELETE ROWS`);
      runDDL(dbConn, `CREATE OR REPLACE TABLE ${varbinTable} (ID INTEGER NOT NULL, DATA VARBINARY(4096)) ON REPLACE DELETE ROWS`);
      runDDL(dbConn, `CREATE OR REPLACE TABLE ${binTable} (ID INTEGER NOT NULL, DATA BINARY(256)) ON REPLACE DELETE ROWS`);
      runDDL(dbConn, `CREATE OR REPLACE TABLE ${multiTable} (ID INTEGER NOT NULL, A BLOB(1M), B BLOB(1M)) ON REPLACE DELETE ROWS`);
    });

    after(() => {
      for (const t of [table, varbinTable, binTable, multiTable]) {
        try { runDDL(dbConn, `DROP TABLE ${t}`); } catch (e) { /* ignore */ }
      }
    });

    // Sizes chosen to exercise the failure modes seen in the repro:
    //   8 B / 1 KiB: free() overwrites the first bytes of the caller's Buffer
    //   1 MiB:       the freed memory is reused while the Buffer still uses it
    const blobSizes = [
      ['8 B', 8],
      ['1 KiB', 1024],
      ['1 MiB', 1024 * 1024],
    ];

    for (const [label, size] of blobSizes) {
      it(`bindParameters round-trips a ${label} BLOB without mutating caller Buffer`, (done) => {
        const id = 1;
        const payload = Buffer.alloc(size, 0xAB);
        const before = Buffer.from(payload); // snapshot for post-bind comparison

        const del = new dbstmt(dbConn);
        del.execSync(`DELETE FROM ${table} WHERE ID = ${id}`);
        del.close();

        const ins = new dbstmt(dbConn);
        ins.prepare(`INSERT INTO ${table} (ID, DATA) VALUES (?, ?)`, (err) => {
          if (err) { ins.close(); return done(err); }
          ins.bindParameters([id, payload], (err) => {
            if (err) { ins.close(); return done(err); }
            ins.execute((_out, err) => {
              ins.close();
              if (err) return done(err);

              // Assertion (2): caller's Buffer must be untouched.
              expect(payload.equals(before), 'caller Buffer mutated by bindParameters').to.be.true;

              // Assertion (1): server-side round-trip matches.
              const sel = new dbstmt(dbConn);
              sel.exec(`SELECT DATA FROM ${table} WHERE ID = ${id}`, (rows, err) => {
                sel.close();
                if (err) return done(err);
                expect(rows).to.be.an('array').with.lengthOf(1);
                const got = rows[0].DATA;
                expect(got).to.be.instanceOf(Buffer);
                expect(got.length).to.equal(size);
                expect(got.equals(before), 'round-tripped BLOB differs from payload').to.be.true;
                done();
              });
            });
          });
        });
      });
    }

    it('bindParametersSync round-trips a 1 KiB BLOB without mutating caller Buffer', () => {
      const id = 2;
      const size = 1024;
      const payload = Buffer.alloc(size, 0xCD);
      const before = Buffer.from(payload);

      const del = new dbstmt(dbConn);
      del.execSync(`DELETE FROM ${table} WHERE ID = ${id}`);
      del.close();

      const ins = new dbstmt(dbConn);
      try {
        ins.prepareSync(`INSERT INTO ${table} (ID, DATA) VALUES (?, ?)`);
        ins.bindParametersSync([id, payload]);
        ins.executeSync();
      } finally {
        ins.close();
      }

      expect(payload.equals(before), 'caller Buffer mutated by bindParametersSync').to.be.true;

      const sel = new dbstmt(dbConn);
      let rows;
      try {
        rows = sel.execSync(`SELECT DATA FROM ${table} WHERE ID = ${id}`);
      } finally {
        sel.close();
      }
      expect(rows).to.be.an('array').with.lengthOf(1);
      const got = rows[0].DATA;
      expect(got).to.be.instanceOf(Buffer);
      expect(got.length).to.equal(size);
      expect(got.equals(before)).to.be.true;
    });

    it('bindParam (2-D, legacy) round-trips a 1 KiB BLOB without mutating caller Buffer', (done) => {
      const id = 3;
      const size = 1024;
      const payload = Buffer.alloc(size, 0xEF);
      const before = Buffer.from(payload);

      const del = new dbstmt(dbConn);
      del.execSync(`DELETE FROM ${table} WHERE ID = ${id}`);
      del.close();

      const ins = new dbstmt(dbConn);
      ins.prepare(`INSERT INTO ${table} (ID, DATA) VALUES (?, ?)`, (err) => {
        if (err) { ins.close(); return done(err); }
        ins.bindParam([[id, IN, 2 /* Integer */], [payload, IN, BLOB]], (err) => {
          if (err) { ins.close(); return done(err); }
          ins.execute((_out, err) => {
            ins.close();
            if (err) return done(err);

            expect(payload.equals(before), 'caller Buffer mutated by bindParam').to.be.true;

            const sel = new dbstmt(dbConn);
            sel.exec(`SELECT DATA FROM ${table} WHERE ID = ${id}`, (rows, err) => {
              sel.close();
              if (err) return done(err);
              expect(rows).to.be.an('array').with.lengthOf(1);
              const got = rows[0].DATA;
              expect(got).to.be.instanceOf(Buffer);
              expect(got.length).to.equal(size);
              expect(got.equals(before)).to.be.true;
              done();
            });
          });
        });
      });
    });

    it('bindParameters round-trips a VARBINARY without mutating caller Buffer', (done) => {
      const id = 4;
      const size = 256;
      const payload = Buffer.alloc(size, 0x5A);
      const before = Buffer.from(payload);

      const del = new dbstmt(dbConn);
      del.execSync(`DELETE FROM ${varbinTable} WHERE ID = ${id}`);
      del.close();

      const ins = new dbstmt(dbConn);
      ins.prepare(`INSERT INTO ${varbinTable} (ID, DATA) VALUES (?, ?)`, (err) => {
        if (err) { ins.close(); return done(err); }
        ins.bindParameters([id, payload], (err) => {
          if (err) { ins.close(); return done(err); }
          ins.execute((_out, err) => {
            ins.close();
            if (err) return done(err);

            expect(payload.equals(before), 'caller Buffer mutated by bindParameters').to.be.true;

            const sel = new dbstmt(dbConn);
            sel.exec(`SELECT DATA FROM ${varbinTable} WHERE ID = ${id}`, (rows, err) => {
              sel.close();
              if (err) return done(err);
              expect(rows).to.be.an('array').with.lengthOf(1);
              const got = rows[0].DATA;
              expect(got).to.be.instanceOf(Buffer);
              expect(got.length).to.equal(size);
              expect(got.equals(before)).to.be.true;
              done();
            });
          });
        });
      });
    });

    // Fixed-width BINARY(n) column — distinct paramType from BLOB and
    // VARBINARY. The input is shorter than the column width, so Db2
    // right-pads with zero bytes server-side; the round-trip check
    // compares against the padded expectation.
    it('bindParameters round-trips a BINARY column without mutating caller Buffer', (done) => {
      const id = 5;
      const inputSize = 64;
      const columnSize = 256;
      const payload = Buffer.alloc(inputSize, 0x77);
      const before = Buffer.from(payload);
      const expected = Buffer.concat([before, Buffer.alloc(columnSize - inputSize, 0x00)]);

      const del = new dbstmt(dbConn);
      del.execSync(`DELETE FROM ${binTable} WHERE ID = ${id}`);
      del.close();

      const ins = new dbstmt(dbConn);
      ins.prepare(`INSERT INTO ${binTable} (ID, DATA) VALUES (?, ?)`, (err) => {
        if (err) { ins.close(); return done(err); }
        ins.bindParameters([id, payload], (err) => {
          if (err) { ins.close(); return done(err); }
          ins.execute((_out, err) => {
            ins.close();
            if (err) return done(err);

            expect(payload.equals(before), 'caller Buffer mutated by bindParameters').to.be.true;

            const sel = new dbstmt(dbConn);
            sel.exec(`SELECT DATA FROM ${binTable} WHERE ID = ${id}`, (rows, err) => {
              sel.close();
              if (err) return done(err);
              expect(rows).to.be.an('array').with.lengthOf(1);
              const got = rows[0].DATA;
              expect(got).to.be.instanceOf(Buffer);
              expect(got.length).to.equal(columnSize);
              expect(got.equals(expected), 'BINARY column not zero-padded as expected').to.be.true;
              done();
            });
          });
        });
      });
    });

    // Small Buffer into a column much larger than the payload. The
    // caller's 1 KiB Buffer is orders of magnitude smaller than the
    // BLOB(8M) column; it must be sent at its own length, without
    // allocating or sending the declared size.
    it('bindParameters handles a small Buffer bound to a much larger BLOB column', (done) => {
      const id = 6;
      const size = 1024;
      const payload = Buffer.alloc(size, 0x3C);
      const before = Buffer.from(payload);

      const del = new dbstmt(dbConn);
      del.execSync(`DELETE FROM ${table} WHERE ID = ${id}`);
      del.close();

      const ins = new dbstmt(dbConn);
      ins.prepare(`INSERT INTO ${table} (ID, DATA) VALUES (?, ?)`, (err) => {
        if (err) { ins.close(); return done(err); }
        ins.bindParameters([id, payload], (err) => {
          if (err) { ins.close(); return done(err); }
          ins.execute((_out, err) => {
            ins.close();
            if (err) return done(err);

            expect(payload.equals(before), 'caller Buffer mutated by bindParameters').to.be.true;

            const sel = new dbstmt(dbConn);
            sel.exec(`SELECT DATA FROM ${table} WHERE ID = ${id}`, (rows, err) => {
              sel.close();
              if (err) return done(err);
              expect(rows).to.be.an('array').with.lengthOf(1);
              const got = rows[0].DATA;
              expect(got).to.be.instanceOf(Buffer);
              expect(got.length).to.equal(size);
              expect(got.equals(before)).to.be.true;
              done();
            });
          });
        });
      });
    });

    // Empty Buffer — still bound INPUT_OUTPUT (it doubles as an output
    // placeholder) but must be sent as a zero-length value. Db2 stores a
    // zero-length BLOB (not NULL); the round-trip returns a zero-length
    // Buffer.
    it('bindParameters handles an empty Buffer bound to a BLOB column', (done) => {
      const id = 7;
      const payload = Buffer.alloc(0);
      const before = Buffer.from(payload);

      const del = new dbstmt(dbConn);
      del.execSync(`DELETE FROM ${table} WHERE ID = ${id}`);
      del.close();

      const ins = new dbstmt(dbConn);
      ins.prepare(`INSERT INTO ${table} (ID, DATA) VALUES (?, ?)`, (err) => {
        if (err) { ins.close(); return done(err); }
        ins.bindParameters([id, payload], (err) => {
          if (err) { ins.close(); return done(err); }
          ins.execute((_out, err) => {
            ins.close();
            if (err) return done(err);

            expect(payload.equals(before), 'caller Buffer mutated by bindParameters').to.be.true;

            const sel = new dbstmt(dbConn);
            sel.exec(`SELECT DATA FROM ${table} WHERE ID = ${id}`, (rows, err) => {
              sel.close();
              if (err) return done(err);
              expect(rows).to.be.an('array').with.lengthOf(1);
              const got = rows[0].DATA;
              expect(got).to.be.instanceOf(Buffer);
              expect(got.length).to.equal(0);
              done();
            });
          });
        });
      });
    });

    // NULL binding — passing `null` for a BLOB column should take the
    // null short-circuit (SQL_NULL_DATA) and bypass the binary branch
    // entirely. The column stores NULL; no caller-Buffer integrity to
    // assert, just that the path doesn't break and the NULL round-trips.
    it('bindParameters stores NULL when given null for a BLOB column', (done) => {
      const id = 8;

      const del = new dbstmt(dbConn);
      del.execSync(`DELETE FROM ${table} WHERE ID = ${id}`);
      del.close();

      const ins = new dbstmt(dbConn);
      ins.prepare(`INSERT INTO ${table} (ID, DATA) VALUES (?, ?)`, (err) => {
        if (err) { ins.close(); return done(err); }
        ins.bindParameters([id, null], (err) => {
          if (err) { ins.close(); return done(err); }
          ins.execute((_out, err) => {
            ins.close();
            if (err) return done(err);

            const sel = new dbstmt(dbConn);
            sel.exec(`SELECT DATA FROM ${table} WHERE ID = ${id}`, (rows, err) => {
              sel.close();
              if (err) return done(err);
              expect(rows).to.be.an('array').with.lengthOf(1);
              expect(rows[0].DATA).to.be.null;
              done();
            });
          });
        });
      });
    });

    // Two binary params in one statement — exercises paramCount > 1
    // allocation/free pairing through freeSp(). Both caller Buffers
    // must be untouched and both columns must round-trip.
    it('bindParameters round-trips multiple BLOB parameters in one statement', (done) => {
      const id = 9;
      const payloadA = Buffer.alloc(512, 0xA1);
      const payloadB = Buffer.alloc(2048, 0xB2);
      const beforeA = Buffer.from(payloadA);
      const beforeB = Buffer.from(payloadB);

      const del = new dbstmt(dbConn);
      del.execSync(`DELETE FROM ${multiTable} WHERE ID = ${id}`);
      del.close();

      const ins = new dbstmt(dbConn);
      ins.prepare(`INSERT INTO ${multiTable} (ID, A, B) VALUES (?, ?, ?)`, (err) => {
        if (err) { ins.close(); return done(err); }
        ins.bindParameters([id, payloadA, payloadB], (err) => {
          if (err) { ins.close(); return done(err); }
          ins.execute((_out, err) => {
            ins.close();
            if (err) return done(err);

            expect(payloadA.equals(beforeA), 'caller Buffer A mutated by bindParameters').to.be.true;
            expect(payloadB.equals(beforeB), 'caller Buffer B mutated by bindParameters').to.be.true;

            const sel = new dbstmt(dbConn);
            sel.exec(`SELECT A, B FROM ${multiTable} WHERE ID = ${id}`, (rows, err) => {
              sel.close();
              if (err) return done(err);
              expect(rows).to.be.an('array').with.lengthOf(1);
              expect(rows[0].A).to.be.instanceOf(Buffer);
              expect(rows[0].B).to.be.instanceOf(Buffer);
              expect(rows[0].A.equals(beforeA)).to.be.true;
              expect(rows[0].B.equals(beforeB)).to.be.true;
              done();
            });
          });
        });
      });
    });

    // Rebind on the same statement handle — call bindParameters twice
    // on the same prepared statement without re-preparing. Previously
    // param[i].buf held a V8 pointer, so freeSp()'s free() on rebind
    // was undefined behaviour; now it holds a malloc'd copy, so the
    // free/re-allocate pairing is exercised and must not double-free
    // or leak. Both round-trips must land correct data server-side and
    // leave both caller Buffers untouched.
    it('bindParameters can rebind on the same prepared statement without re-preparing', (done) => {
      const idA = 10;
      const idB = 11;
      const payloadA = Buffer.alloc(1024, 0xAA);
      const payloadB = Buffer.alloc(2048, 0xBB);
      const beforeA = Buffer.from(payloadA);
      const beforeB = Buffer.from(payloadB);

      const del = new dbstmt(dbConn);
      del.execSync(`DELETE FROM ${table} WHERE ID IN (${idA}, ${idB})`);
      del.close();

      const ins = new dbstmt(dbConn);
      ins.prepare(`INSERT INTO ${table} (ID, DATA) VALUES (?, ?)`, (err) => {
        if (err) { ins.close(); return done(err); }
        ins.bindParameters([idA, payloadA], (err) => {
          if (err) { ins.close(); return done(err); }
          ins.execute((_out, err) => {
            if (err) { ins.close(); return done(err); }
            // Rebind without re-preparing — the part under test.
            ins.bindParameters([idB, payloadB], (err) => {
              if (err) { ins.close(); return done(err); }
              ins.execute((_out, err) => {
                ins.close();
                if (err) return done(err);

                expect(payloadA.equals(beforeA), 'caller Buffer A mutated').to.be.true;
                expect(payloadB.equals(beforeB), 'caller Buffer B mutated').to.be.true;

                const sel = new dbstmt(dbConn);
                sel.exec(`SELECT ID, DATA FROM ${table} WHERE ID IN (${idA}, ${idB}) ORDER BY ID`, (rows, err) => {
                  sel.close();
                  if (err) return done(err);
                  expect(rows).to.be.an('array').with.lengthOf(2);
                  expect(rows[0].DATA.equals(beforeA), 'first bind round-trip corrupted').to.be.true;
                  expect(rows[1].DATA.equals(beforeB), 'second bind round-trip corrupted').to.be.true;
                  done();
                });
              });
            });
          });
        });
      });
    });

  });

  // Binary OUT / INOUT stored procedure parameters. Input values must
  // reach the procedure intact, output values must come back as Buffers
  // of the returned length (they can contain zero bytes), and the
  // caller's input Buffers must not be written to.
  describe('binary output parameters', () => {
    const user = (process.env.USER).toUpperCase();
    const proc = `${user}.BINECHO`;
    const lenProc = `${user}.BINLEN`;
    // The procedure from the issue #150 reproducer, plus a BLOB variant
    // (the issue reports BLOB parameters are affected too).
    const proc150 = `${user}.BIN150`;
    const proc150Blob = `${user}.BIN150B`;
    const fixedProc = `${user}.BINFIXOUT`;
    // Includes zero bytes so a NUL-terminated read would truncate it.
    const pin = Buffer.from([0x01, 0x00, 0x02, 0x00, 0xFF, 0x7F]);
    const suffix = Buffer.from([0x00, 0xFF]);

    before(() => {
      runDDL(dbConn, `CREATE OR REPLACE PROCEDURE ${proc} (
                        IN PIN VARBINARY(64), OUT POUT VARBINARY(66), INOUT PIO BLOB(1M))
                      BEGIN
                        SET POUT = PIN CONCAT BX'00FF';
                        SET PIO = PIO CONCAT PIN;
                      END`);
      // Shape of the reproducer in issue #150: a BINARY(16) input
      // parameter alongside an output parameter.
      runDDL(dbConn, `CREATE OR REPLACE PROCEDURE ${lenProc} (
                        IN P BINARY(16), OUT R INTEGER)
                      BEGIN
                        SET R = LENGTH(P);
                      END`);
      runDDL(dbConn, `CREATE OR REPLACE PROCEDURE ${proc150} (
                        IN BIN_DATA BINARY(16), OUT CHAR_DATA CHAR(1))
                      BEGIN
                        SET CHAR_DATA = '1';
                      END`);
      // Fixed-length BINARY output: the value is padded with zero bytes to
      // the declared length, and the returned length must be that length.
      runDDL(dbConn, `CREATE OR REPLACE PROCEDURE ${fixedProc} (OUT P BINARY(8))
                      BEGIN
                        SET P = BX'0102000304';
                      END`);
      runDDL(dbConn, `CREATE OR REPLACE PROCEDURE ${proc150Blob} (
                        IN BIN_DATA BLOB(1M), OUT CHAR_DATA CHAR(1))
                      BEGIN
                        SET CHAR_DATA = '1';
                      END`);
    });

    after(() => {
      for (const p of [proc, lenProc, proc150, proc150Blob, fixedProc]) {
        try { runDDL(dbConn, `DROP PROCEDURE ${p}`); } catch (e) { /* ignore */ }
      }
    });

    it('bindParam (2-D) returns binary OUT and INOUT values as Buffers', (done) => {
      const inBuf = Buffer.from(pin);
      const ioBuf = Buffer.from([0xAA, 0x00, 0xBB]);
      const ioBefore = Buffer.from(ioBuf);
      dbStmt.prepare(`CALL ${proc}(?, ?, ?)`, (error) => {
        if (error) return done(error);
        dbStmt.bindParam([
          [inBuf, IN, BINARY],
          [Buffer.alloc(0), OUT, BINARY],
          [ioBuf, INOUT, BLOB],
        ], (error) => {
          if (error) return done(error);
          dbStmt.execute((out, error) => {
            if (error) return done(error);
            expect(inBuf.equals(pin), 'IN Buffer mutated').to.be.true;
            expect(ioBuf.equals(ioBefore), 'INOUT Buffer mutated').to.be.true;
            expect(out).to.be.an('array').with.lengthOf(2);
            expect(out[0]).to.be.instanceOf(Buffer);
            expect(out[0].equals(Buffer.concat([pin, suffix]))).to.be.true;
            expect(out[1]).to.be.instanceOf(Buffer);
            expect(out[1].equals(Buffer.concat([ioBefore, pin]))).to.be.true;
            done();
          });
        });
      });
    });

    it('bindParam (2-D) accepts \'\' as a binary OUT placeholder', (done) => {
      dbStmt.prepare(`CALL ${proc}(?, ?, ?)`, (error) => {
        if (error) return done(error);
        dbStmt.bindParam([
          [Buffer.from(pin), IN, BINARY],
          ['', OUT, BINARY],
          [Buffer.from([0x10]), INOUT, BLOB],
        ], (error) => {
          if (error) return done(error);
          dbStmt.execute((out, error) => {
            if (error) return done(error);
            expect(out).to.be.an('array').with.lengthOf(2);
            expect(out[0].equals(Buffer.concat([pin, suffix]))).to.be.true;
            expect(out[1].equals(Buffer.concat([Buffer.from([0x10]), pin]))).to.be.true;
            done();
          });
        });
      });
    });

    it('bindParam (2-D) rejects a non-Buffer value for a binary IN parameter', (done) => {
      dbStmt.prepare(`CALL ${proc}(?, ?, ?)`, (error) => {
        if (error) return done(error);
        dbStmt.bindParam([
          ['not a buffer', IN, BINARY],
          [Buffer.alloc(0), OUT, BINARY],
          [Buffer.alloc(0), INOUT, BLOB],
        ], (error) => {
          expect(error).to.be.an('error');
          expect(error.message).to.match(/MUST BE A BUFFER/);
          done();
        });
      });
    });

    // bindParameters cannot say which parameters are outputs, so on a CALL
    // every binary parameter gets an output slot, as other types do. An IN
    // parameter's slot holds its input value; OUT / INOUT slots hold the
    // procedure's output as a Buffer.
    it('bindParameters on a CALL returns a slot for every binary parameter, outputs as Buffers', (done) => {
      const inBuf = Buffer.from(pin);
      dbStmt.prepare(`CALL ${proc}(?, ?, ?)`, (error) => {
        if (error) return done(error);
        dbStmt.bindParameters([inBuf, '', Buffer.alloc(0)], (error) => {
          if (error) return done(error);
          dbStmt.execute((out, error) => {
            if (error) return done(error);
            expect(inBuf.equals(pin), 'input Buffer mutated').to.be.true;
            expect(out).to.be.an('array').with.lengthOf(3);
            expect(out[0]).to.be.instanceOf(Buffer);
            expect(out[0].equals(pin), 'IN slot should hold the input').to.be.true;
            expect(out[1]).to.be.instanceOf(Buffer);
            expect(out[1].equals(Buffer.concat([pin, suffix]))).to.be.true;
            expect(out[2]).to.be.instanceOf(Buffer);
            expect(out[2].equals(pin)).to.be.true;
            done();
          });
        });
      });
    });

    const fixedOut = Buffer.from([0x01, 0x02, 0x00, 0x03, 0x04, 0x00, 0x00, 0x00]);

    it('bindParam (2-D) returns a fixed-length BINARY OUT value padded to its length', () => {
      const stmt = new dbstmt(dbConn);
      try {
        stmt.prepareSync(`CALL ${fixedProc}(?)`);
        stmt.bindParamSync([[Buffer.alloc(0), OUT, BINARY]]);
        const out = stmt.executeSync();
        expect(out).to.have.lengthOf(1);
        expect(out[0]).to.be.instanceOf(Buffer);
        expect(out[0].equals(fixedOut), `got ${out[0].toString('hex')}`).to.be.true;
      } finally {
        stmt.close();
      }
    });

    it('bindParameters returns a fixed-length BINARY OUT value padded to its length', () => {
      const stmt = new dbstmt(dbConn);
      try {
        stmt.prepareSync(`CALL ${fixedProc}(?)`);
        stmt.bindParametersSync(['']);
        const out = stmt.executeSync();
        expect(out).to.have.lengthOf(1);
        expect(out[0]).to.be.instanceOf(Buffer);
        expect(out[0].equals(fixedOut), `got ${out[0].toString('hex')}`).to.be.true;
      } finally {
        stmt.close();
      }
    });

    // The #150 reproducer, as written in the issue: 1,000 calls, each with
    // a new statement and a new Buffer, async prepare / bindParam /
    // execute, a BINARY(16) IN parameter bound with the 2-D API and a CHAR
    // OUT with a null placeholder. The new Buffer per call matters: the
    // crash needs V8 to release Buffers the driver has already freed.
    // Unpatched, it crashed within a few calls (SIGSEGV), and the BLOB
    // variant hung the process.
    for (const [label, procName, type] of [['BINARY(16)', 'proc150', BINARY], ['BLOB', 'proc150Blob', BLOB]]) {
      it(`bindParam (2-D) survives the #150 reproducer with a ${label} input`, async () => {
        const callProc = procName === 'proc150' ? proc150 : proc150Blob;
        for (let i = 0; i < 1000; i++) {
          const key = Buffer.alloc(16);
          const stmt = new dbstmt(dbConn);
          try {
            await util.promisify(stmt.prepare).bind(stmt)(`CALL ${callProc}(?, ?)`);
            await util.promisify(stmt.bindParam).bind(stmt)([
              [key, IN, type],
              [null, OUT, CHAR],
            ]);
            const out = await new Promise((resolve, reject) => {
              stmt.execute((outputParams, error) => (error ? reject(error) : resolve(outputParams)));
            });
            expect(out, `call ${i}`).to.deep.equal(['1']);
            expect(key.equals(Buffer.alloc(16)), `input Buffer changed on call ${i}`).to.be.true;
          } finally {
            stmt.close();
          }
        }
      });
    }

    // The same procedure shape through the 1-D API. Repeat enough times to
    // catch heap corruption.
    it('bindParameters survives repeated CALLs with a BINARY(16) input (#150\'s shape through the 1-D API)', () => {
      const key = Buffer.from('00112233445566778899aabbccddeeff', 'hex');
      const keyBefore = Buffer.from(key);
      for (let i = 0; i < 200; i++) {
        const stmt = new dbstmt(dbConn);
        try {
          stmt.prepareSync(`CALL ${lenProc}(?, ?)`);
          stmt.bindParametersSync([key, 0]);
          const out = stmt.executeSync();
          expect(out).to.have.lengthOf(2);
          expect(out[0].equals(keyBefore), 'IN slot should hold the input').to.be.true;
          expect(out[1]).to.equal(16);
        } finally {
          stmt.close();
        }
      }
      expect(key.equals(keyBefore), 'input Buffer mutated').to.be.true;
    });
  });

  describe('binary parameter edge cases', () => {
    const user = (process.env.USER).toUpperCase();
    const table = `${user}.BINEDGE`;
    const proc = `${user}.BINEDGEP`;

    // Insert with bindParametersSync on a fresh statement.
    const insertSync = (sql, params) => {
      const stmt = new dbstmt(dbConn);
      try {
        stmt.prepareSync(sql);
        stmt.bindParametersSync(params);
        return stmt.executeSync();
      } finally {
        stmt.close();
      }
    };
    const select = (sql) => {
      const stmt = new dbstmt(dbConn);
      try {
        return stmt.execSync(sql);
      } finally {
        stmt.close();
      }
    };

    before(() => {
      runDDL(dbConn, `CREATE OR REPLACE TABLE ${table} (
                        ID INTEGER NOT NULL, VB VARBINARY(256), BN BINARY(16), B BLOB(2M)) ON REPLACE DELETE ROWS`);
      // N = 0 returns NULLs. Otherwise P is exactly its declared maximum
      // length and Q is 1 KiB of 0xCD doubled N times (REPEAT cannot
      // produce long binary values directly).
      runDDL(dbConn, `CREATE OR REPLACE PROCEDURE ${proc} (
                        IN N INTEGER, OUT P VARBINARY(66), OUT Q BLOB(2M))
                      BEGIN
                        DECLARE I INTEGER DEFAULT 0;
                        IF N = 0 THEN
                          SET P = NULL;
                          SET Q = NULL;
                        ELSE
                          SET P = CAST(REPEAT(BX'AB', 66) AS VARBINARY(66));
                          SET Q = CAST(REPEAT(BX'CD', 1024) AS BLOB(1K));
                          WHILE I < N DO
                            SET Q = Q CONCAT Q;
                            SET I = I + 1;
                          END WHILE;
                        END IF;
                      END`);
    });

    after(() => {
      try { runDDL(dbConn, `DROP PROCEDURE ${proc}`); } catch (e) { /* ignore */ }
      try { runDDL(dbConn, `DROP TABLE ${table}`); } catch (e) { /* ignore */ }
    });

    // The value is copied when it is bound, so the caller may reuse the
    // Buffer straight away (documented in docs/README.md).
    it('inserts the value as it was when bound, even if the Buffer changes before execute', (done) => {
      const payload = Buffer.alloc(64, 0x01);
      const stmt = new dbstmt(dbConn);
      stmt.prepare(`INSERT INTO ${table} (ID, B) VALUES (1, ?)`, (err) => {
        if (err) { stmt.close(); return done(err); }
        stmt.bindParameters([payload], (err) => {
          if (err) { stmt.close(); return done(err); }
          payload.fill(0x99);
          stmt.execute((_out, err) => {
            stmt.close();
            if (err) return done(err);
            const rows = select(`SELECT B FROM ${table} WHERE ID = 1`);
            expect(rows[0].B.equals(Buffer.alloc(64, 0x01))).to.be.true;
            done();
          });
        });
      });
    });

    // A binary parameter takes a Buffer, or '' / an empty Buffer for no
    // value. Anything else used to be thrown away silently: upstream sent
    // the declared size of uninitialised memory instead, and the 2-D API
    // crashed Node for a string. It must be rejected at bind time.
    for (const [label, bad] of [['a non-empty string', 'abc'], ['a number', 123], ['an object', { a: 1 }]]) {
      it(`bindParameters rejects ${label} for a binary parameter`, () => {
        expect(() => insertSync(`INSERT INTO ${table} (ID, B) VALUES (40, ?)`, [bad]))
          .to.throw(/MUST BE A BUFFER/);
      });
    }

    it('bindParameters rejects a non-empty string for an OUT binary parameter on a CALL', () => {
      const stmt = new dbstmt(dbConn);
      try {
        stmt.prepareSync(`CALL ${proc}(?, ?, ?)`);
        expect(() => stmt.bindParametersSync([1, 'abc', ''])).to.throw(/MUST BE A BUFFER/);
      } finally {
        stmt.close();
      }
    });

    for (const io of [['IN', IN], ['OUT', OUT], ['INOUT', INOUT]]) {
      it(`bindParam (2-D) rejects a non-empty string for a binary ${io[0]} parameter`, () => {
        const stmt = new dbstmt(dbConn);
        try {
          stmt.prepareSync(`INSERT INTO ${table} (ID, B) VALUES (41, ?)`);
          expect(() => stmt.bindParamSync([['abc', io[1], BLOB]])).to.throw(/MUST BE A BUFFER/);
        } finally {
          stmt.close();
        }
      });
    }

    // CLI takes a 32-bit length, so a Buffer of 2^31 bytes or more cannot
    // be described to it (no binary column can hold one either). The
    // length used to be cast to 32 bits: 2^32 - 1 became SQL_NULL_DATA and
    // 2^32 + 5 became 5, storing NULL or a few bytes silently. It must be
    // rejected before anything is copied. allocUnsafe leaves the pages
    // untouched, so the test is cheap when the check works.
    it('rejects a Buffer of 2^31 bytes or more before copying it', () => {
      const huge = Buffer.allocUnsafe(2 ** 31);
      const start = process.hrtime.bigint();
      expect(() => insertSync(`INSERT INTO ${table} (ID, B) VALUES (30, ?)`, [huge]), 'bindParameters')
        .to.throw(/TOO LONG/);
      const stmt = new dbstmt(dbConn);
      try {
        stmt.prepareSync(`INSERT INTO ${table} (ID, B) VALUES (31, ?)`);
        expect(() => stmt.bindParamSync([[huge, IN, BLOB]]), 'bindParam').to.throw(/TOO LONG/);
      } finally {
        stmt.close();
      }
      const ms = Number(process.hrtime.bigint() - start) / 1e6;
      expect(ms, `took ${ms.toFixed(0)} ms, so the value was probably copied`).to.be.below(5000);
    });

    it('rejects a value longer than a VARBINARY column with SQL0404', () => {
      expect(() => insertSync(`INSERT INTO ${table} (ID, VB) VALUES (2, ?)`, [Buffer.alloc(300, 0x02)]))
        .to.throw(/SQLCODE=-404/);
    });

    it('rejects a value longer than a BINARY column with SQL0404', () => {
      expect(() => insertSync(`INSERT INTO ${table} (ID, BN) VALUES (3, ?)`, [Buffer.alloc(20, 0x03)]))
        .to.throw(/SQLCODE=-404/);
    });

    // A Buffer can be a view into a larger allocation; only the view's
    // bytes must be sent.
    it('binds only the bytes of a Buffer view with an offset', () => {
      const backing = Buffer.alloc(4096, 0x00);
      backing.fill(0xEE, 1000, 1100);
      insertSync(`INSERT INTO ${table} (ID, B) VALUES (4, ?)`, [backing.subarray(1000, 1100)]);
      const got = select(`SELECT B FROM ${table} WHERE ID = 4`)[0].B;
      expect(got.equals(Buffer.alloc(100, 0xEE))).to.be.true;
    });

    it('binds a plain Uint8Array as binary', () => {
      insertSync(`INSERT INTO ${table} (ID, B) VALUES (5, ?)`, [new Uint8Array([1, 2, 3])]);
      const got = select(`SELECT B FROM ${table} WHERE ID = 5`)[0].B;
      expect(got.equals(Buffer.from([1, 2, 3]))).to.be.true;
    });

    // bindParameters returns a slot for every parameter, as it always has.
    // A Buffer bound input-only gets a copy of its input in its slot.
    it('returns a copy of a non-empty Buffer parameter in the execute() output', () => {
      const out = insertSync(`INSERT INTO ${table} (ID, B) VALUES (?, ?)`, [6, Buffer.from([6, 0, 6])]);
      expect(out).to.have.lengthOf(2);
      expect(out[0]).to.equal(6);
      expect(out[1]).to.be.instanceOf(Buffer);
      expect(out[1].equals(Buffer.from([6, 0, 6]))).to.be.true;
    });

    it('can rebind after a bind error on the same statement', () => {
      const stmt = new dbstmt(dbConn);
      try {
        stmt.prepareSync(`INSERT INTO ${table} (ID, B) VALUES (?, ?)`);
        expect(() => stmt.bindParamSync([[7, IN, INT], ['not a buffer', IN, BLOB]])).to.throw(/MUST BE A BUFFER/);
        stmt.bindParamSync([[7, IN, INT], [Buffer.from([0x07]), IN, BLOB]]);
        stmt.executeSync();
      } finally {
        stmt.close();
      }
      const got = select(`SELECT B FROM ${table} WHERE ID = 7`)[0].B;
      expect(got.equals(Buffer.from([0x07]))).to.be.true;
    });

    // The original crash came from heap corruption, so run many async
    // inserts of different sizes at once.
    it('handles 50 concurrent async inserts without changing any caller Buffer', () => {
      const insertOne = (i) => new Promise((resolve, reject) => {
        const payload = Buffer.alloc(1 + ((i * 997) % 65536), i & 0xff);
        const before = Buffer.from(payload);
        const stmt = new dbstmt(dbConn);
        stmt.prepare(`INSERT INTO ${table} (ID, B) VALUES (?, ?)`, (err) => {
          if (err) { stmt.close(); return reject(err); }
          stmt.bindParameters([100 + i, payload], (err) => {
            if (err) { stmt.close(); return reject(err); }
            stmt.execute((_out, err) => {
              stmt.close();
              if (err) return reject(err);
              resolve({ i, size: payload.length, unchanged: payload.equals(before) });
            });
          });
        });
      });
      return Promise.all(Array.from({ length: 50 }, (_, i) => insertOne(i))).then((results) => {
        expect(results.every((r) => r.unchanged), 'a caller Buffer was changed').to.be.true;
        const rows = select(`SELECT ID, LENGTH(B) AS L, HEX(SUBSTR(B, 1, 1)) AS F FROM ${table} WHERE ID >= 100 ORDER BY ID`);
        expect(rows).to.have.lengthOf(50);
        rows.forEach((row, i) => {
          expect(Number(row.L)).to.equal(results[i].size);
          expect(row.F).to.equal((i & 0xff).toString(16).toUpperCase().padStart(2, '0'));
        });
      });
    });

    const callProc = (n) => {
      const stmt = new dbstmt(dbConn);
      try {
        stmt.prepareSync(`CALL ${proc}(?, ?, ?)`);
        stmt.bindParamSync([[n, IN, INT], [Buffer.alloc(0), OUT, BINARY], [Buffer.alloc(0), OUT, BLOB]]);
        return stmt.executeSync();
      } finally {
        stmt.close();
      }
    };

    it('returns null for NULL binary output values', () => {
      expect(callProc(0)).to.deep.equal([null, null]);
    });

    it('returns binary output values at the declared maximum length and at 1 MiB', () => {
      const out = callProc(10); // 1 KiB doubled 10 times = 1 MiB
      expect(out).to.have.lengthOf(2);
      expect(out[0].equals(Buffer.alloc(66, 0xAB)), 'VARBINARY(66) output').to.be.true;
      expect(out[1].length).to.equal(1024 * 1024);
      expect(out[1].equals(Buffer.alloc(1024 * 1024, 0xCD)), 'BLOB output').to.be.true;
    });
  });

  // bindParameters binds every parameter as input/output and returns one
  // output slot per parameter. Binary parameters must keep that shape:
  // statements that are not CALLs bind a Buffer input-only (cheap) and
  // return a copy of the input; CALLs bind it input/output so a procedure's
  // INOUT value comes back.
  describe('bindParameters output array for binary parameters', () => {
    const user = (process.env.USER).toUpperCase();
    const table = `${user}.BINOUTA`;
    const ioProc = `${user}.BINIO`;
    const inProc = `${user}.BININCH`;

    const run = (sql, params) => {
      const stmt = new dbstmt(dbConn);
      try {
        stmt.prepareSync(sql);
        stmt.bindParametersSync(params);
        return stmt.executeSync();
      } finally {
        stmt.close();
      }
    };

    before(() => {
      runDDL(dbConn, `CREATE OR REPLACE TABLE ${table} (ID INTEGER, B BLOB(1M)) ON REPLACE DELETE ROWS`);
      runDDL(dbConn, `CREATE OR REPLACE PROCEDURE ${ioProc} (
                        INOUT V VARBINARY(64), INOUT B BLOB(1M))
                      BEGIN
                        SET V = V CONCAT BX'00FF';
                        SET B = B CONCAT V;
                      END`);
      // The shape of the #150 reproducer: binary IN, then a CHAR OUT.
      runDDL(dbConn, `CREATE OR REPLACE PROCEDURE ${inProc} (
                        IN A BINARY(16), OUT R CHAR(1))
                      BEGIN
                        SET R = '1';
                      END`);
    });

    after(() => {
      for (const p of [ioProc, inProc]) {
        try { runDDL(dbConn, `DROP PROCEDURE ${p}`); } catch (e) { /* ignore */ }
      }
      try { runDDL(dbConn, `DROP TABLE ${table}`); } catch (e) { /* ignore */ }
    });

    it('returns an array, not null, when the only parameter is a Buffer (sync)', () => {
      const out = run(`INSERT INTO ${table} (B) VALUES (?)`, [Buffer.from([1, 2, 3])]);
      expect(out).to.be.an('array').with.lengthOf(1);
      expect(out[0].equals(Buffer.from([1, 2, 3]))).to.be.true;
    });

    it('returns an array, not null, when the only parameter is a Buffer (async)', (done) => {
      const stmt = new dbstmt(dbConn);
      stmt.prepare(`INSERT INTO ${table} (B) VALUES (?)`, (err) => {
        if (err) { stmt.close(); return done(err); }
        stmt.bindParameters([Buffer.from([4, 5, 6])], (err) => {
          if (err) { stmt.close(); return done(err); }
          stmt.execute((out, err) => {
            stmt.close();
            if (err) return done(err);
            expect(out).to.be.an('array').with.lengthOf(1);
            expect(out[0].equals(Buffer.from([4, 5, 6]))).to.be.true;
            done();
          });
        });
      });
    });

    it('returns the procedure\'s INOUT values for non-empty Buffers on a CALL', () => {
      const v = Buffer.from([0x01, 0x00, 0x02]);
      const b = Buffer.from([0x09]);
      const out = run(`CALL ${ioProc}(?, ?)`, [v, b]);
      const vOut = Buffer.from([0x01, 0x00, 0x02, 0x00, 0xFF]);
      expect(out).to.have.lengthOf(2);
      expect(out[0].equals(vOut), 'VARBINARY INOUT').to.be.true;
      expect(out[1].equals(Buffer.concat([b, vOut])), 'BLOB INOUT').to.be.true;
      expect(v.equals(Buffer.from([0x01, 0x00, 0x02])), 'caller Buffer changed').to.be.true;
    });

    // The statement type is worked out from the SQL text, so leading
    // whitespace, comments and lowercase must still count as a CALL.
    it('recognises a CALL after comments, newlines and in lowercase', () => {
      const v = Buffer.from([0x07]);
      const sql = `/* leading comment */\n  -- line comment\n\tcall ${ioProc}(?, ?)`;
      const out = run(sql, [v, Buffer.from([0x08])]);
      expect(out[0].equals(Buffer.from([0x07, 0x00, 0xFF])), 'VARBINARY INOUT').to.be.true;
      expect(out[1].equals(Buffer.from([0x08, 0x07, 0x00, 0xFF])), 'BLOB INOUT').to.be.true;
    });

    // Placeholders ('' or an empty Buffer) have no data. Outside a CALL
    // there are no outputs, so they are sent as zero-length values;
    // upstream sent the declared size (zeros or uninitialised memory).
    for (const [label, placeholder, id] of [['\'\'', '', 21], ['an empty Buffer', Buffer.alloc(0), 22]]) {
      it(`stores a zero-length value and returns an empty Buffer for ${label} outside a CALL`, () => {
        const out = run(`INSERT INTO ${table} (ID, B) VALUES (?, ?)`, [id, placeholder]);
        expect(out).to.have.lengthOf(2);
        expect(out[1]).to.be.instanceOf(Buffer);
        expect(out[1].length, 'output slot length').to.equal(0);
        const stmt = new dbstmt(dbConn);
        let rows;
        try {
          rows = stmt.execSync(`SELECT LENGTH(B) AS L FROM ${table} WHERE ID = ${id}`);
        } finally {
          stmt.close();
        }
        expect(Number(rows[0].L), 'stored length').to.equal(0);
      });
    }

    // On a CALL, a placeholder for an INOUT parameter is an empty input,
    // not the declared size of zeros.
    for (const [label, placeholder] of [['\'\'', ''], ['an empty Buffer', Buffer.alloc(0)]]) {
      it(`passes ${label} to an INOUT parameter on a CALL as an empty value`, () => {
        const out = run(`CALL ${ioProc}(?, ?)`, [placeholder, placeholder]);
        const vOut = Buffer.from([0x00, 0xFF]);
        expect(out).to.have.lengthOf(2);
        expect(out[0].equals(vOut), `VARBINARY INOUT was ${out[0].length} bytes`).to.be.true;
        expect(out[1].equals(vOut), `BLOB INOUT was ${out[1].length} bytes`).to.be.true;
      });
    }

    // A binary IN parameter before an OUT parameter must not move the
    // OUT value to a different index.
    it('keeps later outputs at their index after a binary IN parameter on a CALL', () => {
      const key = Buffer.alloc(16, 0x5A);
      const out = run(`CALL ${inProc}(?, ?)`, [key, '']);
      expect(out).to.have.lengthOf(2);
      expect(out[0].equals(key), 'IN slot should hold the input').to.be.true;
      expect(out[1]).to.equal('1');
    });
  });

  // Binding a small Buffer to a very large column must not cost time or
  // memory proportional to the declared column size. Binding the full
  // declared size took ~1 s per insert for BLOB(1G) and ~44 s for
  // BLOB(2G) on a small test system; input-only binding takes
  // milliseconds.
  describe('binary parameter cost is independent of declared column size', () => {
    const user = (process.env.USER).toUpperCase();
    const table = `${user}.BLOB2G`;

    before(() => {
      runDDL(dbConn, `CREATE OR REPLACE TABLE ${table} (ID INTEGER NOT NULL, DATA BLOB(2G)) ON REPLACE DELETE ROWS`);
    });

    after(() => {
      try { runDDL(dbConn, `DROP TABLE ${table}`); } catch (e) { /* ignore */ }
    });

    const count = 10;
    const insertAll = (bind) => {
      const payload = Buffer.alloc(1024, 0x42);
      const before = Buffer.from(payload);
      const start = process.hrtime.bigint();
      for (let i = 0; i < count; i++) {
        const stmt = new dbstmt(dbConn);
        try {
          stmt.prepareSync(`INSERT INTO ${table} (ID, DATA) VALUES (?, ?)`);
          bind(stmt, i, payload);
          stmt.executeSync();
        } finally {
          stmt.close();
        }
      }
      const ms = Number(process.hrtime.bigint() - start) / 1e6;
      expect(payload.equals(before), 'caller Buffer mutated').to.be.true;
      return ms;
    };

    it(`bindParametersSync inserts ${count} x 1 KiB into BLOB(2G) quickly`, () => {
      const ms = insertAll((stmt, i, payload) => stmt.bindParametersSync([i, payload]));
      expect(ms, `${count} inserts took ${ms.toFixed(0)} ms`).to.be.below(count * 500);
    });

    it(`bindParamSync (2-D, IN) inserts ${count} x 1 KiB into BLOB(2G) quickly`, () => {
      const ms = insertAll((stmt, i, payload) => stmt.bindParamSync([[i, IN, INT], [payload, IN, BLOB]]));
      expect(ms, `${count} inserts took ${ms.toFixed(0)} ms`).to.be.below(count * 500);
    });

    // An empty Buffer or '' outside a CALL is sent as a zero-length input,
    // so it must not allocate (or return) the declared 2 GB.
    for (const [label, placeholder] of [['\'\'', ''], ['an empty Buffer', Buffer.alloc(0)]]) {
      it(`bindParametersSync inserts ${label} into BLOB(2G) quickly`, () => {
        const start = process.hrtime.bigint();
        for (let i = 0; i < 3; i++) {
          const stmt = new dbstmt(dbConn);
          try {
            stmt.prepareSync(`INSERT INTO ${table} (ID, DATA) VALUES (?, ?)`);
            stmt.bindParametersSync([1000 + i, placeholder]);
            const out = stmt.executeSync();
            expect(out[1].length, 'output slot length').to.equal(0);
          } finally {
            stmt.close();
          }
        }
        const ms = Number(process.hrtime.bigint() - start) / 1e6;
        expect(ms, `3 inserts took ${ms.toFixed(0)} ms`).to.be.below(3 * 500);
      });
    }

    it('round-trips a 1 KiB value through the BLOB(2G) column', () => {
      const payload = Buffer.alloc(1024, 0x43);
      const ins = new dbstmt(dbConn);
      try {
        ins.prepareSync(`INSERT INTO ${table} (ID, DATA) VALUES (2000, ?)`);
        ins.bindParametersSync([payload]);
        ins.executeSync();
      } finally {
        ins.close();
      }
      const sel = new dbstmt(dbConn);
      let rows;
      try {
        // Cast so the fetch path does not bind a 2 GB result buffer.
        rows = sel.execSync(`SELECT CAST(DATA AS BLOB(4K)) AS DATA FROM ${table} WHERE ID = 2000`);
      } finally {
        sel.close();
      }
      expect(rows).to.have.lengthOf(1);
      expect(rows[0].DATA.equals(payload)).to.be.true;
    });
  });
});
