import * as sql from "mssql";
import msnodesqlv8 from "mssql/msnodesqlv8";
import { Readable } from "stream";

interface Entity {
    value: number;
}

interface AnotherEntity {
    property: string;
}

var config: sql.config = {
    user: "user",
    password: "password",
    server: "ip",
    database: "database",
    connectionTimeout: 10000,
    options: {
        encrypt: true,
    },
    pool: {},
    authentication: {
        type: "default",
        options: {
            userName: "user",
            password: "password",
        },
    },
    beforeConnect: (conn) => {
        conn.on("debug", message => console.info(message));
        conn.on("error", err => console.error(err));
        conn.removeAllListeners();
    },
};

var connectionString = "Server=localhost,1433;Database=database;User Id=username;Password=password;Encrypt=true";

var configOrConnectionString: sql.config | string;

var minimalConfig: sql.config = { server: "ip" };

var connectionStringTest: sql.ConnectionPool = new sql.ConnectionPool("connectionstring", (err) => {
    if (err) {
        return err;
    }
});

var connection: sql.ConnectionPool = new sql.ConnectionPool(config, function(err: any) {
    if (err != null) {
        console.warn("Issue with connecting to SQL Server!");
    } else {
        connection.query`SELECT ${1} as value`.then(res => {});
        var requestQuery = new sql.Request(connection);

        var getArticlesQuery = "SELECT * FROM TABLE";

        requestQuery.query(getArticlesQuery, function(err, result) {
            if (err) {
                console.error(`Error happened calling Query: ${err.name} ${err.message}`);
            } // checking to see if the articles returned as at least one.
            else if (result.recordset.length > 0) {
            }
        });

        requestQuery.query`SELECT * FROM TABLE`.then(res => {});

        getArticlesQuery = "SELECT 1 as value FROM TABLE";

        requestQuery.query<Entity>(getArticlesQuery, function(err, result) {
            if (err) {
                console.error(`Error happened calling Query: ${err.name} ${err.message}`);
            } // checking to see if the articles returned as at least one.
            else if (result.recordset.length > 0 && result.recordset[0].value) {
            }
        });

        var requestStoredProcedure = new sql.Request(connection);
        var testId: number = 0;
        var testString: string = "test";

        requestStoredProcedure.input("pId", testId);
        requestStoredProcedure.input("pString", testString);

        requestStoredProcedure.execute("StoredProcedureName", function(err, recordsets, returnValue) {
            if (err != null) {
                console.error(`Error happened calling Query: ${err.name} ${err.message}`);
            } else {
                console.info(returnValue);
            }
        });

        requestStoredProcedure.execute<Entity>("StoredProcedureName", function(err, recordsets, returnValue) {
            if (err != null) {
                console.error(`Error happened calling Query: ${err.name} ${err.message}`);
            } else {
                console.info(returnValue);
            }
        });

        requestStoredProcedure.execute<[Entity, AnotherEntity]>(
            "StoredProcedureName",
            function(err, recordsets, returnValue) {
                if (err != null) {
                    console.error(`Error happened calling Query: ${err.name} ${err.message}`);
                } else {
                    console.info(returnValue);
                    recordsets.recordsets[0]; // $ExpectType IRecordSet<Entity>
                    recordsets.recordsets[1]; // $ExpectType IRecordSet<AnotherEntity>
                }
            },
        );

        var requestStoredProcedureWithOutput = new sql.Request(connection);
        var testId: number = 0;
        var testString: string = "test";

        // checking default input/output methods

        requestStoredProcedureWithOutput.input("name", sql.VarChar, "abc"); // varchar(3)
        requestStoredProcedureWithOutput.input("name", sql.VarChar(50), "abc"); // varchar(MAX)
        requestStoredProcedureWithOutput.output("name", sql.VarChar); // varchar(8000)
        requestStoredProcedureWithOutput.output("name", sql.VarChar, "abc"); // varchar(3)

        requestStoredProcedureWithOutput.input("name", sql.Decimal, 155.33); // decimal(18, 0)
        requestStoredProcedureWithOutput.input("name", sql.Decimal(10), 155.33); // decimal(10, 0)
        requestStoredProcedureWithOutput.input("name", sql.Decimal(10, 2), 155.33); // decimal(10, 2)

        requestStoredProcedureWithOutput.input("name", sql.DateTime2, new Date()); // datetime2(7)
        requestStoredProcedureWithOutput.input("name", sql.DateTime2(5), new Date()); // datetime2(5)

        requestStoredProcedureWithOutput.input("name", "abc");

        // checking replaceInput method

        requestStoredProcedureWithOutput.replaceInput("name", sql.VarChar, "abc"); // varchar(3)
        requestStoredProcedureWithOutput.replaceInput("name", sql.VarChar(50), "abc"); // varchar(MAX)

        requestStoredProcedureWithOutput.replaceInput("name", sql.Decimal, 155.33); // decimal(18, 0)
        requestStoredProcedureWithOutput.replaceInput("name", sql.Decimal(10), 155.33); // decimal(10, 0)
        requestStoredProcedureWithOutput.replaceInput("name", sql.Decimal(10, 2), 155.33); // decimal(10, 2)

        requestStoredProcedureWithOutput.replaceInput("name", sql.DateTime2, new Date()); // datetime2(7)
        requestStoredProcedureWithOutput.replaceInput("name", sql.DateTime2(5), new Date()); // datetime2(5)

        requestStoredProcedureWithOutput.replaceInput("name", "abc");

        // executing stored procedure

        requestStoredProcedure.execute("StoredProcedureName", function(err, recordsets, returnValue) {
            if (err != null) {
                console.error(`Error happened calling Query: ${err.name} ${err.message}`);
            } else {
                console.info(requestStoredProcedureWithOutput.parameters["output"].value);
            }
        });

        requestStoredProcedure.execute<Entity>("StoredProcedureName", function(err, recordsets, returnValue) {
            if (err != null) {
                console.error(`Error happened calling Query: ${err.name} ${err.message}`);
            } else {
                console.info(requestStoredProcedureWithOutput.parameters["output"].value);
            }
        });
    }
});

var connectionUnionTypeTest = new sql.ConnectionPool(configOrConnectionString);

function test_connection_string_parser() {
    var parsedConfig: sql.config = sql.ConnectionPool.parseConnectionString(connectionString);
    parsedConfig.pool; // $ExpectType PoolOpts<Connection>
    parsedConfig.options; // $ExpectType IOptions
}

function test_table() {
    var table = new sql.Table("#temp_table");

    table.create = true;

    table.columns.add("name", sql.VarChar(sql.MAX), { nullable: false });
    table.columns.add("type", sql.Int, { nullable: false });
    table.columns.add("amount", sql.Decimal(7, 2), { nullable: false });

    table.rows.add("name", 42, 3.50);
    table.rows.add("name2", 7, 3.14);

    table.rows.clear();

    table.rows.add("name3", 21, 3.12);
}

function test_table2() {
    var table = new sql.Table("#temp_table2");

    table.create = true;

    table.columns.add("col1", sql.VarChar, { length: sql.MAX, nullable: false });
    table.columns.add("col2", sql.Int, { nullable: false, identity: true });
    table.columns.add("col3", sql.VarChar, { nullable: false, readOnly: true });
    table.columns.add("col4", sql.VarChar, { nullable: false, length: 20 });
    table.columns.add("col5", sql.Decimal(7, 2), { nullable: false });

    [["name", 42, 3.50], ["name2", 7, 3.14]].forEach((row: sql.IRow) => table.rows.add(...row));

    table.rows.clear();
}

function _getSqlType(type: any): sql.ISqlType {
    return sql.TYPES[type.typeName](type.length | type.precision, type.scale);
}

function test_promise_returns() {
    // Methods return a promises if the callback is omitted.
    var connection: sql.ConnectionPool = new sql.ConnectionPool(config);
    connection.connect().then(() => {});
    connection.close().then(() => {});
    connection.query("SELECT 1").then((recordset) => {});
    connection.query<Entity>("SELECT 1 as value").then(res => {});
    connection.query`SELECT ${1}`.then((recordset) => {});
    connection.batch("create procedure #temporary as select * from table").then((recordset) => {});
    connection.batch<Entity>("create procedure #temporary as select * from table;select 1 as value").then(
        (recordset) => {},
    );
    connection.batch`create procedure #temporary as select ${1} from table`.then((recordset) => {});
    connection.batch<Entity>`create procedure #temporary as select ${1} from table`.then((recordset) => {});

    var preparedStatment = new sql.PreparedStatement(connection);
    preparedStatment.prepare("SELECT @myValue").then(() => {});
    preparedStatment.execute({ myValue: 1 }).then((recordSet) => {});
    preparedStatment.unprepare().then(() => {});

    const transaction = new sql.Transaction(connection);
    transaction.begin().then(() => {});
    transaction.begin(sql.ISOLATION_LEVEL.READ_COMMITTED).then(() => {}).catch(() => {});
    transaction.begin(sql.ISOLATION_LEVEL.READ_COMMITTED).then(trans => {}).catch(err => {});
    transaction.begin(undefined, err => {
        err; // $ExpectType ConnectionError | TransactionError
    });
    (async () => {
        await transaction.begin();
        transaction.begin(sql.ISOLATION_LEVEL.READ_COMMITTED);
    })();
    transaction.commit().then(() => {});
    transaction.rollback().then(() => {});

    var request = new sql.Request();
    request.batch("create procedure #temporary as select * from table;select 1 as value").then((recordset) => {});
    request.batch<Entity>("create procedure #temporary as select * from table;select 1 as value").then(
        (recordset) => {},
    );
    request.batch`create procedure #temporary as select * from table;select ${1} as value`.then((recordset) => {});
    request.batch<Entity>`create procedure #temporary as select * from table;select ${1} as value`.then(
        (recordset) => {},
    );
    request.bulk(new sql.Table("table_name")).then(() => {});
    request.query("SELECT 1").then((recordset) => {});
    request.query`SELECT ${1} as value`.then(res => {});
    request.query<Entity>("SELECT 1 as value").then(res => {});
    request.query`SELECT ${1}`.then((recordset) => {});
    request.query<Entity>`SELECT ${1}`.then((recordset) => {});
    request.execute("procedure_name").then((recordset) => {});

    const strings = ["SELECT * FROM table WHERE id = ", ""];
    connection.query(strings, 1).then(res => {});
    connection.batch(strings, 1).then(res => {});
    request.query(strings, 1).then(res => {});
    request.batch(strings, 1).then(res => {});
}

function test_channels() {
    sql.CHANNELS.TRACE_QUERY; // $ExpectType "mssql:query"
    sql.CHANNELS.CONNECTION_RELEASE; // $ExpectType "mssql:connection:release"
    msnodesqlv8.CHANNELS.TRACE_PREPARED_STATEMENT_EXECUTE; // $ExpectType "mssql:prepared-statement:execute"
    // @ts-expect-error
    sql.CHANNELS.TRACE_QUERY = "mssql:query";
}

function test_request_overrides() {
    var connection: sql.ConnectionPool = new sql.ConnectionPool(config);
    var transaction = new sql.Transaction(connection);
    connection.request({ requestTimeout: 60000 }); // $ExpectType Request
    new sql.Request(connection, { requestTimeout: 60000 }); // $ExpectType Request
    new sql.Request(transaction, { requestTimeout: 60000 }); // $ExpectType Request
    new msnodesqlv8.Request(undefined, { requestTimeout: 60000 }); // $ExpectType Request
    var request = new sql.Request(undefined, { requestTimeout: 60000 });
    request.query<Entity>("SELECT 1 as value"); // $ExpectType Promise<IResult<Entity>>
    // @ts-expect-error
    connection.request({ requestTimeout: "60000" });
}

function test_prepared_statement_overrides() {
    var connection: sql.ConnectionPool = new sql.ConnectionPool(config);
    var transaction = new sql.Transaction(connection);
    new sql.PreparedStatement(connection, { requestTimeout: 60000 }); // $ExpectType PreparedStatement
    new sql.PreparedStatement(transaction, { requestTimeout: 60000 }); // $ExpectType PreparedStatement
    new msnodesqlv8.PreparedStatement(undefined, { requestTimeout: 60000 }); // $ExpectType PreparedStatement
    // @ts-expect-error
    new sql.PreparedStatement(connection, { timeout: 60000 });
}

function test_transaction_overrides() {
    var connection: sql.ConnectionPool = new sql.ConnectionPool(config);
    connection.transaction({ requestTimeout: 60000 }); // $ExpectType Transaction
    new msnodesqlv8.Transaction(undefined, { requestTimeout: 60000 }); // $ExpectType Transaction
    var transaction = new sql.Transaction(connection, { requestTimeout: 60000 });
    var request = transaction.request({ requestTimeout: 1000 });
    request.query<Entity>("SELECT 1 as value"); // $ExpectType Promise<IResult<Entity>>
    // @ts-expect-error
    transaction.request({ timeout: 1000 });
}

async function test_global_functions() {
    sql.on("error", err => {}); // $ExpectType ConnectionPool
    sql.off("error", () => {}); // $ExpectType ConnectionPool
    sql.removeListener("error", () => {}); // $ExpectType ConnectionPool
    sql.batch("SELECT 1"); // $ExpectType Promise<IResult<any>>
    sql.batch<Entity>`SELECT ${1}`; // $ExpectType Promise<IResult<Entity>>
    sql.batch("SELECT 1", (err, result) => {});
    const pool = await sql.close(); // pool: ConnectionPool | null
    sql.close(err => {}); // $ExpectType ConnectionPool
}

function test_global_pool_not_exported() {
    // mssql does not export its global pool, so sql.pool is always undefined
    // @ts-expect-error
    sql.pool;
}

function test_mssql_error_codes() {
    const err = new sql.ConnectionError("Cannot close a pool while it is connecting", "ECONNECTING");
    err.code; // $ExpectType MSSQL_ERROR_CODE
    type Added = "ECLOSING" | "ECONNECTING" | "EDUPEPARAM" | "EDEPRECATED" | "EPARAM" | "EJSON" | "ENAME";
    let added: Extract<sql.MSSQL_ERROR_CODE, Added>;
    added; // $ExpectType "ECLOSING" | "ECONNECTING" | "EDUPEPARAM" | "EDEPRECATED" | "EPARAM" | "EJSON" | "ENAME"
}

function test_tedious_error_codes() {
    const err = new sql.ConnectionError("Server responded with unknown TDS version.", "ETDS");
    err.code; // $ExpectType MSSQL_ERROR_CODE
    type FromTedious = "EENCRYPT" | "ETDS" | "EINTERFACENOTSUPP" | "EINVALIDSTATE";
    let fromTedious: Extract<sql.MSSQL_ERROR_CODE, FromTedious>;
    fromTedious; // $ExpectType "EENCRYPT" | "ETDS" | "EINTERFACENOTSUPP" | "EINVALIDSTATE"
}

function test_error_code_from_socket() {
    const err = new sql.RequestError(new Error("socket hang up"), "EREQUEST");
    err.code; // $ExpectType MSSQL_ERROR_CODE
    const dropped = err.code === "ECONNRESET" || err.code === "ESOCKET";
    dropped; // $ExpectType boolean
    const code: sql.MSSQL_ERROR_CODE = "ECONNRESET";
}

function test_removed_error_codes() {
    let removed: Extract<sql.MSSQL_ERROR_CODE, "EALREADYCONNECTED" | "EALREADYCONNECTING">;
    removed; // $ExpectType never
    const code: sql.MSSQL_ERROR_CODE = "EALREADYCONNECTED";
}

function test_request_error_class_and_state() {
    const err = new sql.RequestError(new Error("boom"), "EREQUEST");
    err.class; // $ExpectType number
    err.state; // $ExpectType string | number
    const severe = err.class >= 16;
    new msnodesqlv8.RequestError(new Error("boom"), "EREQUEST").state; // $ExpectType string | number
    // @ts-expect-error
    err.class.toUpperCase();
}

function test_request_error_preceding_errors() {
    const err = new sql.RequestError(new Error("second"), "EREQUEST");
    err.precedingErrors; // $ExpectType RequestError[]
    err.precedingErrors.forEach(preceding => {
        preceding; // $ExpectType RequestError
        preceding.number; // $ExpectType number
    });
}

function test_request_template() {
    const request = new sql.Request();
    const command = request.template`SELECT * FROM table WHERE id = ${1} AND name IN (${["a", "b"]})`;
    command; // $ExpectType string
    request.query<Entity>(command).then(res => {});
    // @ts-expect-error
    request.template("SELECT 1");
}

function test_request_replace_output() {
    const request = new sql.Request();
    request.output("myval", sql.Int);
    request.replaceOutput("myval", sql.BigInt); // $ExpectType Request
    request.replaceOutput("myval", sql.VarChar(50), "abc"); // $ExpectType Request
}

function test_request_cancel() {
    const request = new sql.Request();
    request.query("waitfor delay '00:00:05'; select 1 as number").catch(err => {});
    request.cancel(); // $ExpectType boolean
}

function test_request_paused() {
    const request = new sql.Request();
    request.stream = true;
    request.pause();
    request.paused; // $ExpectType boolean
    // @ts-expect-error
    request.paused = false;
}

async function test_request_array_row_mode_columns() {
    const request = new sql.Request();
    request.arrayRowMode = true;
    const result = await request.query("select 1 as value, 'x' as value");
    result.columns[0][1].name; // $ExpectType string
    result.columns[0][1].index; // $ExpectType number
    const msRequest = new msnodesqlv8.Request();
    msRequest.arrayRowMode = true;
    const procedureResult = await msRequest.execute<Entity>("procedure_name");
    procedureResult.columns[0].length; // $ExpectType number
}

function test_transaction_begin_callback() {
    const transaction = new sql.Transaction();
    // $ExpectType Transaction
    transaction.begin(err => {});
    // @ts-expect-error
    transaction.begin(err => {}).then(() => {});
}

function test_transaction_name() {
    const transaction = new sql.Transaction();
    transaction.name; // $ExpectType string
    transaction.name = "nightly import";
    transaction.name = null;
    transaction.name = undefined;
    // @ts-expect-error
    transaction.name = 1;
}

function test_prepared_statement_replace_parameters() {
    const ps = new sql.PreparedStatement();
    ps.input("id", sql.Int).output("total", sql.Int);
    ps.replaceInput("id", sql.BigInt); // $ExpectType PreparedStatement
    ps.replaceOutput("total", sql.Decimal(10, 2)); // $ExpectType PreparedStatement
    // @ts-expect-error
    ps.replaceInput("id");
}

async function test_prepared_statement_prepare() {
    const ps = new sql.PreparedStatement();
    ps.input("id", sql.Int);
    const prepared = await ps.prepare("select @id as value"); // $ExpectType PreparedStatement
    prepared.execute<Entity>({ id: 1 }); // $ExpectType Promise<IProcedureResult<Entity>>
}

function test_prepared_statement_array_row_mode() {
    const ps = new sql.PreparedStatement();
    ps.arrayRowMode; // $ExpectType boolean
    ps.arrayRowMode = true;
    // @ts-expect-error
    ps.arrayRowMode = "true";
}

function test_prepared_statement_stream() {
    const ps = new sql.PreparedStatement();
    ps.stream; // $ExpectType boolean
    ps.stream = true;
    // @ts-expect-error
    ps.stream = "true";
}

function test_table_declare() {
    const table = new sql.Table("#temp_table");
    table.columns.add("id", sql.Int, { nullable: false, primary: true });
    table.declare(); // $ExpectType string
}

function test_bulk_lock_table() {
    const request = new sql.Request();
    request.bulk(new sql.Table("#temp_table"), { lockTable: true }); // $ExpectType Promise<IBulkResult>
}

function test_bulk_order() {
    const request = new sql.Request();
    const table = new sql.Table("#temp_table");
    request.bulk(table, { order: { created_at: "ASC", "[Created At]": "DESC" } }); // $ExpectType Promise<IBulkResult>
    // @ts-expect-error
    request.bulk(table, { order: { created_at: "UP" } });
}

function test_binary_length() {
    sql.Binary(16); // $ExpectType ISqlTypeWithLength
    sql.Binary(); // $ExpectType ISqlTypeWithLength
    sql.TYPES.Binary(16); // $ExpectType ISqlTypeWithLength
    new sql.Request().input("hash", sql.Binary(32), Buffer.alloc(32));
}

function test_upper_case_type_aliases() {
    sql.VARCHAR; // $ExpectType ISqlTypeFactoryWithLength
    sql.XML; // $ExpectType ISqlTypeFactoryWithNoParams
    sql.DECIMAL(10, 2); // $ExpectType ISqlTypeWithPrecisionScale
    sql.BINARY(16); // $ExpectType ISqlTypeWithLength
    msnodesqlv8.DATETIME2(3); // $ExpectType ISqlTypeWithScale
    new sql.Request().input("name", sql.NVARCHAR(50), "abc");
}

function test_get_type_by_value() {
    sql.getTypeByValue(1); // $ExpectType () => ISqlType
    const isNVarChar: boolean = sql.getTypeByValue("abc") === sql.NVarChar;
    new sql.Request().input("value", sql.getTypeByValue(1), 1);
    // @ts-expect-error
    sql.getTypeByValue(1).type;
}

function test_connect_callback_pool() {
    const pool = new sql.ConnectionPool(config, (err, connected) => {
        connected; // $ExpectType ConnectionPool
    });
    pool.connect((err, connected) => {
        connected; // $ExpectType ConnectionPool
    });
    sql.connect(config, (err, connected) => {
        connected; // $ExpectType ConnectionPool
    });
}

function test_removed_declarations() {
    const pool = new sql.ConnectionPool(config);
    // @ts-expect-error
    sql.DRIVERS;
    // @ts-expect-error
    pool.driver;
    // @ts-expect-error
    new sql.Request(pool).transaction;
    // @ts-expect-error
    new sql.PreparedStatement(pool).transaction;
}

function test_config_connection_string() {
    const v8config: sql.config = {
        server: "localhost",
        connectionString: "Driver={ODBC Driver 18 for SQL Server};Server=localhost;Trusted_Connection=yes;",
    };
    v8config.connectionString; // $ExpectType string
    const pool = new msnodesqlv8.ConnectionPool(v8config);
    // @ts-expect-error
    const options: sql.IOptions = { connectionString: "Server=localhost" };
}

function test_request_constructor() {
    // Request can be constructed with a connection, preparedStatment, transaction or no arguments
    var connection: sql.ConnectionPool = new sql.ConnectionPool(config);
    var preparedStatment = new sql.PreparedStatement(connection);
    var transaction = new sql.Transaction(connection);

    var request1 = new sql.Request(connection);
    var request2 = new sql.Request(preparedStatment);
    var request3 = new sql.Request(transaction);
    var request4 = new sql.Request();
}

function test_prepared_statement_constructor() {
    // Request can be constructed with a connection, preparedStatment, transaction or no arguments
    var connection: sql.ConnectionPool = new sql.ConnectionPool(config);
    var preparedStatment = new sql.PreparedStatement(connection);
    var transaction = new sql.Transaction(connection);

    var preparedSatement1 = new sql.PreparedStatement(connection);
    var preparedSatement2 = new sql.PreparedStatement(transaction);
}

function test_classes_extend_eventemitter() {
    var connection: sql.ConnectionPool = new sql.ConnectionPool(config);
    var transaction = new sql.Transaction();
    var request = new sql.Request();
    var preparedStatment = new sql.PreparedStatement();

    connection.on("connect", () => {});
    transaction.on("begin", () => {});
    transaction.on("commit", () => {});
    transaction.on("rollback", () => {});
    request.on("done", () => {});
    request.on("error", () => {});

    preparedStatment.on("error", () => {});
}

async function test_msnodesqlv8() {
    const connection = new msnodesqlv8.ConnectionPool({
        server: "localhost",
        database: "master",
        options: { trustedConnection: true },
    });
    await connection.connect();
    const result = await connection.query`SELECT * FROM sys.databases`;
    await connection.close();
}

function test_rows_and_columnns() {
    var table = new sql.Table("#temp_table3");
    table.columns.forEach(col => col.name);
}

function test_mssql_errors() {
    // Test constructors
    const sqlDriverError = new Error("mock error");
    const mssqlStringError = new sql.MSSQLError("Something went wrong");
    const baseMSSQLError = new sql.MSSQLError(sqlDriverError, "EREQUEST");
    const connectionError = new sql.ConnectionError(sqlDriverError, "ELOGIN");
    const requestError = new sql.RequestError(sqlDriverError, "EREQUEST");
    const preparedStatementError = new sql.PreparedStatementError(sqlDriverError, "EINJECT");
    const transactionError = new sql.TransactionError(sqlDriverError, "EABORT");

    // Test inheritance
    if (
        "name" in baseMSSQLError
        && "name" in connectionError
        && "name" in requestError
        && "name" in preparedStatementError
        && "name" in transactionError
    ) {
        let name: string = baseMSSQLError.name;
        let msg: string = requestError.message;
        let lineNo: number = requestError.lineNumber;
        let err: Error = requestError.originalError;
        err = connectionError.originalError;
        err = preparedStatementError.originalError;
        err = transactionError.originalError;
    }
}

async function test_global_connect_config() {
    const value = "test_value";
    try {
        let pool = await sql.connect(config);
        let result1 = await pool.request()
            .input("input_parameter", sql.Int, value)
            .query("select * from mytable where id = @input_parameter");

        console.dir(result1);

        // Stored procedure

        let result2 = await pool.request()
            .input("input_parameter", sql.Int, value)
            .output("output_parameter", sql.VarChar(50))
            .execute("procedure_name");

        console.dir(result2);
    } catch (err) {
        // ... error checks
    }
}

function test_globa_request_callback_config() {
    const value = "test_value";
    sql.connect(config, err => {
        // ... error checks

        // Query

        new sql.Request().query("select 1 as number", (err, result) => {
            // ... error checks

            console.dir(result);
        });

        // Stored Procedure

        new sql.Request()
            .input("input_parameter", sql.Int, value)
            .output("output_parameter", sql.VarChar(50))
            .execute("procedure_name", (err, result) => {
                // ... error checks

                console.dir(result);
            });
    });
}

function test_global_request_promise_config() {
    const value = "test_value";
    sql.connect(connectionString).then(pool => {
        // Query

        return pool.request()
            .input("input_parameter", sql.Int, value)
            .query("select * from mytable where id = @input_parameter");
    }).then(() => {}).catch(err => {});
}

async function test_global_connect_connection_string() {
    const value = "test_value";
    try {
        let pool = await sql.connect(connectionString);
        let result1 = await pool.request()
            .input("input_parameter", sql.Int, value)
            .query("select * from mytable where id = @input_parameter");

        console.dir(result1);

        // Stored procedure

        let result2 = await pool.request()
            .input("input_parameter", sql.Int, value)
            .output("output_parameter", sql.VarChar(50))
            .execute("procedure_name");

        console.dir(result2);
    } catch (err) {
        // ... error checks
    }
}

function test_globa_request_callback_connection_string() {
    const value = "test_value";
    sql.connect(connectionString, err => {
        // ... error checks

        // Query

        new sql.Request().query("select 1 as number", (err, result) => {
            // ... error checks

            console.dir(result);
        });

        // Stored Procedure

        new sql.Request()
            .input("input_parameter", sql.Int, value)
            .output("output_parameter", sql.VarChar(50))
            .execute("procedure_name", (err, result) => {
                // ... error checks

                console.dir(result);
            });
    });
}

function test_global_request_promise_connection_string() {
    const value = "test_value";
    sql.connect(connectionString).then(pool => {
        // Query

        return pool.request()
            .input("input_parameter", sql.Int, value)
            .query("select * from mytable where id = @input_parameter");
    }).then(() => {}).catch(err => {});
}

function test_connection_options() {
    sql.connect({
        options: {
            // @ts-expect-error
            useColumnNames: false,
        },
    }).then(() => {
        // noop
    });
}

function test_request_to_readable_stream() {
    const request = new sql.Request();

    // toReadableStream returns a Readable stream.
    const stream: Readable = request.toReadableStream();

    // You can optionally specify ReadableOptions.
    request.toReadableStream({ highWaterMark: 10 });
}

function test_set_request_options() {
    const request = new sql.Request();
    request.stream = true;
    request.arrayRowMode = true;

    request.query("select 'asdf' as name, 'qwerty' as other_name, 'jkl' as name");
    request.on("recordset", recordset => console.log(recordset));
}

function test_value_handler() {
    sql.valueHandler.set(sql.TYPES.Int, value => value + 1);
    sql.valueHandler.set(sql.TYPES.Date, (value: Date | null) => value && value.toISOString().slice(0, 10));
    sql.valueHandler; // $ExpectType Map<ISqlTypeFactory, (value: any) => unknown>
}
